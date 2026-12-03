function tentukanPi(jariJari){
    if(jariJari % 7 === 0){
        return 22/ 7
    } else {
        return 3.14
    }
}

function hitungLuas(jariJari) {
    const pi = tentukanPi(jariJari)
    return pi * jariJari * jariJari
}

function hitungKeliling(jariJari){
    const pi = tentukanPi(jariJari)
    return 2 * pi * jariJari
}

function tampilkanHasilLingkaran(jariJari){
    const luas = hitungLuas(jariJari)
    const keliling = hitungKeliling(jariJari)
    console.log(luas,keliling)
}

const r = 12
tampilkanHasilLingkaran(r)