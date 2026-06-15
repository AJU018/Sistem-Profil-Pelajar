function paparMaklumat(){

    let nama = document.getElementById("nama").value.trim();
    let program = document.getElementById("program").value;
    let email = document.getElementById("email").value.trim();

    if(nama === ""){
        alert("Sila masukkan nama pelajar!");
        return;
    }

    if(program === ""){
        alert("Sila pilih program!");
        return;
    }

    if(email === ""){
        alert("Sila masukkan e-mail!");
        return;
    }

    document.getElementById("output").innerHTML = `
        <h3>Maklumat Pelajar</h3>

        <p><b>Nama:</b> ${nama}</p>

        <p><b>Program:</b> ${program}</p>

        <p><b>Email:</b> ${email}</p>
    `;
}