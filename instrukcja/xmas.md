# Zasady ogólne - Laboratoria oceniane z HTML/CSS/JS
## Ogólne zasady
- Laboratoria trwają około 1.5h.
- do usykania jest 10 pkt, 5 pkt jest potrzbene do zdania laboratorium
- Laboratorium bazuje na zrobionej pracy domowej. Nie mozna korzystać z czyjejś pracy.
- Mozna korzystać z własnych notatek, materiałów z zajęć, i internetu w zakresie sprawdzania dokumentacji.
Uzycie narzędzi AI czy próba komunikacji z innymi osobami będzie skutkować wynikiem 0 pkt za laboratoria.

## Zasady wysyłania pracy
Swoje rozwiązanie prześlij w formacie .zip w wszystkimi potrzebnymi plikami do jego otwarcia (łącznie ze zdjęciami).
Plik podpisz: **paw1_xmas_imię_nazwisko.zip**
Pracę wstaw na Leon w wyznacoznym terminie (~koniec zajęć)

## Zasady odnośnie implementacji
Obowiązują zasady z zadania domowego opisane w sekcji "Podstawowe zasady", w skrócie:
- wszystkie style znajdują się w plikach .css, kod JavaScript znajduje się w pliku .js. Pliki te muszą być odpowiednio podpięte w dokumentach
- obowiązuje struktura i zasady HTML5
- unikamy hard-coded pozycjonowania
- uzywamy jednostek względnych (relative units)
- uzywamy CSS do dodawania marginesów/paddingów nie pustych spacji
- zdjęcia są wstawiane za pomocą background-image, i ich rozmiar nie moe być zmieniany manualanie tylko przez CSS jeśli zachodzi potrzeba (nie powinna zajść)

**Nalezy jak najwierniej odwzorować załączoną wizualizację. Jest ona punktem odniesienia jesli coś jest niejasne/nieokreślone**

Nieprzestrzeganie powyższych zasad lub innych wymagań określonych w tym dokumencie
może skutkować odjęciem punktów od końcowej oceny - w zależności od kontekstu i wagi
naruszenia.

UWAGI:
- jeśli nie potrafisz uzyskać jakiegoś efektu - dodaj co mozesz. Przyznawane będą ułamkowe punkty za częściowe rozwiązania.
- zadanie laboratoryjne jest oceniane osobno od zadania domowego. 
- moze się zdarzyć, ze jakiś element dodatkowo dodaliście w zadaniu domowym, a 
pojawi się dzisiaj na laboratoriach. Działajcie zgodnie z dzisiejszą instrukcją, np. jeśli ustawiliście w domu czcionkę, a dzisiaj jest inna, to trzeba ją zmienić
- zwróć uwagę czy spełniasz wymogi HTML5, zwłaszcza doctype i wymagany atrybut w html tagu
- jesli brakuje ci jakiejs części z zadania domowego i utrudnia ci to dodanie jakiejś funkcjonalności, skonsultuj się z prowadzącym 


---

## index.html

### Poprawność HTML i CSS

- **0.25p** Poprawny HTML5, w tym:
  - poprawnie zadeklarowany doctype
  - atrybut odpowiadający za język w tagu `<html>`
  - poprawne użycie tagów semantycznych

- **0.25p**  
  Ustaw rodzinę czcionek (`font-family`) przynajmniej dla pliku `index.html` na  
  **"Mountains of Christmas", serif**.  

  Czcionkę zaimportuj w tagu `<head>` dokumentu, używając:
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@400;700&display=swap" rel="stylesheet">
  ```
- **0.5p**  
  Użyj pliku **`stars.png`** jako kolejnego obrazu tła w headerze (`background-image`).
  - pozycjonowanie obrazu musi odpowiadać wizualizacji
  - obraz powinien być powielany tylko w jednym kierunku
  - obraz powinien przylegać do górnej krawędzi headera
![header](header.png)
- **1.25p (HTML/CSS) + 1.5p (JS)**  
  Pod headerem i nad sekcją z głównym kontentem strony powinien znajdować się **banner**:
  - banner powinien mieć ustawione `position: sticky`
  - banner powinien „przykleić się” wizualnie do górnej krawędzi ekranu po minięciu dolnej krawędzi headera
  - banner powinien znajdować się nad całym kontentem strony  
    (w razie potrzeby zastosuj `z-index`)
  - banner powinien zajmować całą szerokość viewportu
  - banner powinien mieć białe tło i widoczny border
  - na środku banneru znajduje się napis **„✨ Days to Xmas ✨”**
  - pod napisem znajduje się liczba dni do świąt (**2025-12-24**) obliczona przy pomocy JavaScript

  ![banner](banner.png)
  ![banner move](banner_move.png)

  **Wymagania JavaScript dla liczby dni:**
  - upewnij się, że obliczenia są wykonywane dopiero po załadowaniu struktury DOM
  - użyj `new Date()` do obliczeń
  - wykonuj obliczenia tylko na pełnych dniach (bez godzin, minut itp.), w formacie `YYYY-MM-DD`.  Link do dokładnego przykładu  [MDN Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date#formats_of_tostring_method_return_values) z pokazaniem jak tworzyć obiekt z dokładną datą. 
  - operacje na datach zwracane są w milisekundach
  - do przeliczenia milisekund na dni użyj wzoru:
    ```js
    days = ms / (1000 * 60 * 60 * 24)
    ```
    **Zaokrąglij wynik w odpowiednią stronę, tak aby liczba dni była liczbą całkowitą.**
  - zwiększ rozmiar czcionki liczby dni (`font-size`), stosując jednostkę względną odnoszącą się do rozmiaru czcionki elementu głównego dokumentu (root element)

  - **0.75p**  
  Karty piosenek mają nałożony efekt blur, który znika po najechaniu kursorem:
  - do uzyskania efektu blur użyj właś ciwości`filter` z funkcją `blur` [MDN blur()](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/address)
  - użyj odpowiedniej pseudoklasy, aby uzyskać opisany efekt
  - wartości blur wybierz dowolne (rekomendowane raczej niewielkie)
  ![alt text](blur.png)

- **1.75p**  
  Dodaj stopkę (`footer`) na samym dole strony:
  - użyj semantycznego tagu dla stopki
  - użyj semantycznego tagu `<address>` dla danych kontaktowych  
    W elemencie `<address>` należy umieszczać wyłącznie dane kontaktowe (w tym adres fizyczny) oraz nazwę osoby lub organizacji, do której te dane się odnoszą ([MDN address](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/address))
  - cała zawartość stopki powinna być wycentrowana wertykalnie i horyzontalnie
  - elementy `✉️ • 📞 • 💬` powinny znajdować się w równych odstępach od siebie
  - do znaku koperty (`hello@gmail.com`)  dodaj link z odpowiednio ustawionym atrybutem `href` (`mailto:`). Zobacz przykład [MDN a](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/address)
  - usuń domyślną stylizację linku
  - tekst **„Contact us!”** powinien znajdować się pod ikonami
![footer](footer.png)
- **0.25p**  
  Użyj przynajmniej raz **Flexboxa lub Grid** (np. w bannerze lub footerze).

---

Dodany `footer` oraz `banner` powinny być **w miarę responsywne** dla rozdzielczości około **320×480 px**.  
Zezwól co najmniej na zawijanie tekstu.


## form.html

Formularz powinien reagować na wprowadzane dane  
(**walidacja na żywo - zdarzenia (events) `input` / `blur`**) dla każdego pola.  
Wszystkie pola muszą być poprawnie uzupełnione, aby umożliwić wysyłkę formularza.

- **1p**  
  Dodanie do sekcji **„About me”** pola tekstowego  
  **„Your city or magical land”** 
  ![about me input](form_about_me.png)
  Dodaj walidację w JS dla tego pola:
  - walidacja musi być wykonana w JavaScript
  - pole nie może być puste
  - nazwa miejsca powinna zaczynać się wielką literą, a po niej muszą występować małe litery (co najmniej jedna)
  - dozwolone są wyłącznie litery, w tym polskie znaki
  - **możesz użyć podanego poniżej wyrażenia regularnego**
  - w przypadku błędu wyświetlany jest odpowiedni komunikat:
    - jeśli użytkownik nie podał żadnej wartości:  
      **„City or magical land is required.”**
    - jeśli wartość nie spełnia reguł:  
      **„Start with a capital letter. Only letters allowed.”**

- **0.75p**  
  Dodanie do sekcji **„My wishlist”** pola  
  **„Choose the presents you’d like:”** zawierającego przyciski typu `radio`:
  - LEGO set
  - Doll
  - Toy car  

  Wszystkie radio buttony muszą należeć do tej samej grupy.

- **1p**  
  Treść listu powinna zostać zaktualizowana o:
  - wartość z pola **„Your city or magical land”**
  - wybrany prezent z pola **„Choose the presents you'd like”**
![alt text](my_whishlist.png)

- **0.75p**  
  Wyświetlanie błędów (dla co najmniej jednego pola):
  - w przypadku błędu kolor czcionki etykiety zmienia się na czerwony
  - do komunikatu błędu znajdującego się pod inputem dodaj znak **„X”**
  - znak „X” powinien być dodany przy użyciu pseudo-elementu `::before`
![alt text](errors.png)
---

### REGEX

```js
const cityRegex = /^[A-Za-zĄąĆćĘęŁłŃńÓóŚśŻżŹź ]{2,30}$/;