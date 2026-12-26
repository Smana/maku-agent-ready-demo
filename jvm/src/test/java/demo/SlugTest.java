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
  void keepsDigitsAndDashesTheRest() {
    assertEquals("release-2-10-notes", Slug.of("Release 2.10 notes"));
  }
}
