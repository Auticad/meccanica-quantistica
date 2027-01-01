package it.meccanicaquantistica.map;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.IntStream;

import it.meccanicaquantistica.content.Card;
import it.meccanicaquantistica.content.Sources;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Mappa 3D: scienziati, laboratori, esperimenti e argomenti. La posizione viene dalla media dei vettori dei brani.
 * I legami documentati e la somiglianza calcolata restano separati: la seconda non prova un'influenza.
 */
@RestController
public class MapController {

    private static final int NEIGHBOURS = 8;

    /** group = area dello scienziato, oppure tipo dell'argomento. */
    public record Node(String id, String type, String name, String group, String link, double x, double y, double z) {
    }

    public record Similar(String a, String b, double similarity) {
    }

    /** kind = legame fra scienziati oppure LABORATORIO: l'idea si prova in quel laboratorio. */
    public record Link(String from, String to, String kind, String description, List<Card.Source> sources) {
    }

    /** semantic = false finche' mancano gli embedding: restano solo i legami documentati. */
    public record Data(boolean semantic, List<Node> nodes, List<Similar> similar, List<Link> links) {
    }

    private final JdbcClient jdbc;
    private final Sources sources;

    public MapController(JdbcClient jdbc, Sources sources) {
        this.jdbc = jdbc;
        this.sources = sources;
    }

    private record Base(String id, String type, String name, String group, String link) {
    }

    @GetMapping("/api/map")
    public Data map() {
        List<Base> base = new ArrayList<>(jdbc.sql("""
                        SELECT s.slug, s.name, f.name AS field FROM scientist s JOIN field f ON f.id = s.field_id
                        WHERE s.content_hash IS NOT NULL ORDER BY f.id, s.position""")
                .query((rs, n) -> new Base("scienziato:" + rs.getString(1), "SCIENZIATO", rs.getString(2), rs.getString(3), "/scienziati/" + rs.getString(1))).list());
        base.addAll(jdbc.sql("""
                        SELECT DISTINCT ON (node) node, kind, heading, link FROM passage
                        WHERE kind IN ('TEORIA', 'ESPERIMENTO', 'FONDAMENTI', 'MITO', 'INTERPRETAZIONE', 'APPLICAZIONE', 'LASER', 'BUCO_NERO', 'CERN', 'RELATIVITA', 'ATOMI') ORDER BY node, id""")
                .query((rs, n) -> new Base(rs.getString(1), rs.getString(2), name(rs.getString(2), rs.getString(3)), rs.getString(2), rs.getString(4))).list());
        Set<String> ids = new LinkedHashSet<>(base.stream().map(Base::id).toList());
        Map<String, double[]> vectors = new LinkedHashMap<>();
        jdbc.sql("SELECT node, avg(embedding)::text FROM passage WHERE embedding IS NOT NULL GROUP BY node")
                .query((rs, n) -> vectors.put(rs.getString(1), unit(parse(rs.getString(2))))).list();
        boolean semantic = vectors.keySet().containsAll(ids);

        List<Similar> similar = new ArrayList<>();
        double[][] pos;
        if (semantic) {
            double[][] v = base.stream().map(b -> vectors.get(b.id())).toArray(double[][]::new);
            pos = pca(v);
            for (int i = 0; i < v.length; i++) {
                final int a = i;
                double[] sim = Arrays.stream(v).mapToDouble(x -> dot(v[a], x)).toArray();
                // la pagina puo' nascondere gli argomenti: servono abbastanza vicini anche tra i soli scienziati
                for (boolean people : new boolean[]{true, false}) {
                    IntStream.range(0, v.length).filter(j -> j != a && base.get(j).type().equals("SCIENZIATO") == people).boxed()
                            .sorted(Comparator.comparingDouble((Integer j) -> sim[j]).reversed()).limit(NEIGHBOURS)
                            .forEach(j -> similar.add(new Similar(base.get(a).id(), base.get(j).id(), Math.round(sim[j] * 1000) / 1000.0)));
                }
            }
            similar.sort(Comparator.comparingDouble(Similar::similarity).reversed());
        } else {
            pos = spiral(base.size());
        }
        List<Node> nodes = new ArrayList<>();
        for (int i = 0; i < base.size(); i++) {
            Base b = base.get(i);
            nodes.add(new Node(b.id(), b.type(), b.name(), b.group(), b.link(), pos[i][0], pos[i][1], pos[i][2]));
        }
        record Raw(String from, String to, String kind, String description, List<String> keys) {
        }
        List<Link> links = new ArrayList<>(jdbc.sql("""
                        SELECT a.slug AS f, b.slug AS t, r.kind, r.description, r.source_keys
                        FROM relation r JOIN scientist a ON a.id = r.from_id JOIN scientist b ON b.id = r.to_id ORDER BY r.id""")
                .query((rs, n) -> new Raw("scienziato:" + rs.getString("f"), "scienziato:" + rs.getString("t"), rs.getString("kind"),
                        rs.getString("description"), Sources.strings(rs.getArray("source_keys")))).list().stream()
                .map(r -> new Link(r.from(), r.to(), r.kind(), r.description(), sources.of(r.keys()))).toList());
        links.addAll(jdbc.sql("""
                        SELECT DISTINCT node, 'teoria:' || substr(lab, 2) AS place FROM passage
                        WHERE lab IS NOT NULL AND kind NOT IN ('TEORIA', 'FORMULA') ORDER BY 1, 2""")
                .query((rs, n) -> new Link(rs.getString(1), rs.getString(2), "LABORATORIO", "", List.of())).list().stream()
                .filter(l -> ids.contains(l.from()) && ids.contains(l.to())).toList());
        return new Data(semantic, nodes, similar, links);
    }

    /** Dal titolo del brano al nome dell'argomento: "Effetto tunnel: intuizione (1 di 2)" diventa "Effetto tunnel". */
    static String name(String kind, String heading) {
        String h = heading.replaceFirst(" \\(\\d+ di \\d+\\)$", "");
        return switch (kind) {
            case "TEORIA" -> h.replaceFirst(": (intuizione|usi attuali e curiosità|derivazione)$", "");
            case "LASER", "BUCO_NERO", "CERN", "RELATIVITA", "ATOMI" -> h.replaceFirst(", esercizio svolto.*$", "").replaceFirst(": .*$", "");
            case "ESPERIMENTO" -> h.substring(0, h.indexOf(','));
            case "MITO", "INTERPRETAZIONE", "APPLICAZIONE" -> h.substring(h.indexOf(": ") + 2).replaceFirst("\\.$", "");
            default -> h.replaceFirst(", esercizio svolto.*$", "");
        };
    }

    /** Punti di partenza distinti e sempre uguali: poi la pagina li dispone seguendo i legami. */
    private static double[][] spiral(int n) {
        double[][] p = new double[n][];
        for (int i = 0; i < n; i++) {
            double y = 1 - 2 * (i + 0.5) / n;
            double r = Math.sqrt(1 - y * y);
            double angle = i * Math.PI * (3 - Math.sqrt(5));
            p[i] = new double[]{r * Math.cos(angle), y, r * Math.sin(angle)};
        }
        return p;
    }

    /** Le tre direzioni di massima varianza, trovate sulla matrice dei prodotti (n x n) con il metodo delle potenze. */
    static double[][] pca(double[][] v) {
        int n = v.length;
        int d = v[0].length;
        double[] mean = new double[d];
        for (double[] x : v) {
            for (int k = 0; k < d; k++) {
                mean[k] += x[k] / n;
            }
        }
        double[][] c = new double[n][d];
        for (int i = 0; i < n; i++) {
            for (int k = 0; k < d; k++) {
                c[i][k] = v[i][k] - mean[k];
            }
        }
        double[][] g = new double[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = i; j < n; j++) {
                g[i][j] = g[j][i] = dot(c[i], c[j]);
            }
        }
        double[][] out = new double[n][3];
        for (int axis = 0; axis < 3; axis++) {
            double[] e = new double[n];
            for (int i = 0; i < n; i++) {
                e[i] = Math.sin(1 + i * (axis + 1.7));      // punto di partenza fisso: la mappa e' uguale a ogni apertura
            }
            double lambda = 0;
            for (int it = 0; it < 300; it++) {
                double[] next = new double[n];
                for (int i = 0; i < n; i++) {
                    next[i] = dot(g[i], e);
                }
                lambda = Math.sqrt(dot(next, next));
                if (lambda < 1e-12) {
                    break;
                }
                for (int i = 0; i < n; i++) {
                    e[i] = next[i] / lambda;
                }
            }
            double max = Arrays.stream(e).map(Math::abs).max().orElse(1);
            for (int i = 0; i < n; i++) {
                out[i][axis] = max == 0 ? 0 : e[i] / max;
                for (int j = 0; j < n; j++) {
                    g[i][j] -= lambda * e[i] * e[j];
                }
            }
        }
        return out;
    }

    private static double[] parse(String s) {
        return Arrays.stream(s.substring(1, s.length() - 1).split(",")).mapToDouble(Double::parseDouble).toArray();
    }

    private static double[] unit(double[] v) {
        double n = Math.sqrt(dot(v, v));
        return Arrays.stream(v).map(x -> n == 0 ? 0 : x / n).toArray();
    }

    private static double dot(double[] a, double[] b) {
        double s = 0;
        for (int i = 0; i < a.length; i++) {
            s += a[i] * b[i];
        }
        return s;
    }
}
