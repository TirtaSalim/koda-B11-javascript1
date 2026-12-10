```mermaid
flowchart TD
    A((Mulai)) --> B[/"radius"/]
    B --> C["calculate(radius, callback)"]
    C --> D["determinePi(radius)"]
    D --> E{"radius % 7 === 0?"}
    E -- "Ya" --> F["pi = 22 / 7"]
    E -- "Tidak" --> G["pi = 3.14"]
    F --> H["callback(pi, radius)"]
    G --> H
    H --> I{"area / circumference?"}
    I -- "areaFormula" --> J["pi * radius * radius"]
    I -- "circumferenceFormula" --> K["2 * pi * radius"]
    J --> L[/hasil/]
    K --> L
    L --> M(((Selesai)))