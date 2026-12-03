##flowchart

```mermaid

flowchart TD
    A((Mulai)) --> B[/"nilai = [80, 92, 65, 88, 75]"/]
    B --> C["max = nilai[0], min = nilai[0], total = 0, i = 0"]
    C --> D{"i < nilai.length?"}
    D -- "Ya" --> E["total += nilai[i]"]
    E --> F{"nilai[i] > max?"}
    F -- "Ya" --> G["max = nilai[i]"]
    F -- "Tidak" --> H{"nilai[i] < min?"}
    G --> H
    H -- "Ya" --> I["min = nilai[i]"]
    H -- "Tidak" --> J["i++"]
    I --> J
    J --> D
    D -- "Tidak" --> K["average = total / nilai.length"]
    K --> L[/max, min, average/]
    L --> M(((Selesai)))

```

## penjelasan cara kerja ##

di kode ini saya membuat dua callback , yaitu areaFormula untuk rumus luas dan circumferenceFormula untuk rumus keliling. keduanya dikirim ke fungsi calculate, yang tugasnya itu menentukan nilai pi dan mengambil radius. setelah itu cacalculate menjalankan callback yang diterima, jadi bagian yang sama itu ditulis sekali di calculate , dan bagian yang berbeda seperti rumusnya itu diserahkan ke callback .