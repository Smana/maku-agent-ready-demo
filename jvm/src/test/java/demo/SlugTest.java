package demo;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class SlugTest {
  @Test
  void joinsWordsWithDashes() {
    assertEquals("hello-maku", Slug.of("Hello, Maku!"));
  }

  @Test
  void dropsAccents() {
    assertEquals("cafe-creme", Slug.of("Café crème"));
  }

  @Test
  void collapsesSeparatorsAndTrims() {
    assertEquals("hello-world", Slug.of("  --Hello   World--  "));
  }
}
