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

"Di sini saya membungkus logika perhitungan lingkaran ke dalam objek literal circleCalculator supaya terorganisir dalam satu modul. Alurnya dimulai saat circleCalculator.calculateAll(r) dipanggil dengan input r = 12.Di dalam calculateAll, saya memanggil this.calculateArea(radius) dan this.calculateCircumference(radius). Keduanya sama-sama memanggil this.determinePi(radius) untuk mengecek apakah radius % 7 === 0—jika ya pakai 22 / 7, jika tidak pakai 3.14. Setelah masing-masing rumus dihitung, calculateAll mengembalikan objek baru berisi { radius, area, circumference }.Secara desain, method-method perhitungannya saya jaga agar tetap pure dan deterministik: tidak memutasi state di dalam objek maupun variabel di luar, dan console.log saya letakkan di luar supaya side effect I/O terpisah dari logika bisnis dan mudah di unit test."