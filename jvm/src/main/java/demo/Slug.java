package demo;

import java.text.Normalizer;
import java.util.Locale;

/** Turns a title into a URL slug: lower case, ASCII letters and digits joined by single dashes. */
public final class Slug {
  private Slug() {}

  public static String of(String title) {
    String ascii = Normalizer.normalize(title, Normalizer.Form.NFD).replaceAll("\\p{M}", "");
    String slug = ascii.toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]+", "-");
    return slug.replaceAll("^-+|-+$", "");
  }
}
