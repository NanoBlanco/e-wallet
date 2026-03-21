$(document).ready(function () {
  // Index.html
  $("#btnLogin").click(function () {
    const correo = $("#correo").val().trim();
    const clave = $("#password").val().trim();
    if (correo === "" || clave === "") {
      correo === "" ? $("#msg_user").show() : "";
      clave === "" ? $("#msg_pass").show("") : "";
      return;
    }

    if (correo !== "rey@mail.com" || clave !== "1234") {
      $("#msg_val").show();
      return;
    } else {
      $("#msg_val").hide();
    }

    localStorage.setItem("saldo", 1000000);
    localStorage.setItem("transacciones", JSON.stringify([]));
    window.location.href = "menu.html";
  });

  $("#correo").on("input", function () {
    $("#msg_user").hide();
  });

  $("#password").on("input", function () {
    $("#msg_pass").hide();
  });

  $("#togglePassword").on("click", function () {
    const $password = $("#password");
    const $icon = $(this).find("i");

    const isPassword = $password.attr("type") === "password";

    $password.attr("type", isPassword ? "text" : "password");
    $icon
      .toggleClass("fa-eye", !isPassword)
      .toggleClass("fa-eye-slash", isPassword);
  });

  // Menu.html
  $("#saldo").text(localStorage.getItem("saldo"));
  $("#infoModal").modal("show");

  // Deposit.html
  $("#depositar").click(function () {
    const monto = parseInt($("#monto").val());
    let saldo = parseInt(localStorage.getItem("saldo"));

    if (monto <= 0) return;

    saldo += monto;
    localStorage.setItem("saldo", saldo);

    const trans = JSON.parse(localStorage.getItem("transacciones"));
    trans.push({ tipo: "Depósito", monto });
    localStorage.setItem("transacciones", JSON.stringify(trans));

    alert("Depósito realizado");
    window.location.href = "menu.html";
  });

  // Sendmoney.html
  $("#enviar").click(function () {
    const destino = $("#destino").val();
    const monto = parseInt($("#monto").val());
    let saldo = parseInt(localStorage.getItem("saldo"));

    if (destino === "" || monto <= 0 || monto > saldo) {
      alert("Datos inválidos");
      return;
    }

    saldo -= monto;
    localStorage.setItem("saldo", saldo);

    const trans = JSON.parse(localStorage.getItem("transacciones"));
    trans.push({ tipo: "Envío", destino, monto });
    localStorage.setItem("transacciones", JSON.stringify(trans));

    alert("Transferencia exitosa");
    window.location.href = "menu.html";
  });

  // Transactions.html
  const trans = JSON.parse(localStorage.getItem("transacciones"));

  function render(lista) {
    $("#lista").empty();
    lista.forEach((t) => {
      $("#lista").append(
        `<li class="list-group-item">${t.tipo} - $${t.monto || ""}</li>`,
      );
    });
  }

  render(trans);

  $("#filtro").keyup(function () {
    const val = $(this).val().toLowerCase();
    const filtradas = trans.filter((t) => t.tipo.toLowerCase().includes(val));
    render(filtradas);
  });
});
