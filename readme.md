```mermaid

flowchart TD
    A((Mulai)) --> B[/ r/]
    B --> C{r % 7 == 0?}
    C -->|ya| D[ PI 22/7]
    C -->|Tidak | E[ PI 3.14]
    D -->F["L = π * r * r"]
    E --> F
    F --> G["K = 2 * π * r"]
    G --> H[/L, K/]
    H --> I(((Selesai)))


```