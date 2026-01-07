document.getElementById("formSolicitacao").addEventListener("submit", function(e) {
    e.preventDefault();

    const mensagem = `
🆕 *Nova Solicitação - InfotecSoft*

📌 *Dados da Empresa*
Tipo: ${tipo.value}
Empresa: ${empresa.value}
CNPJ: ${cnpj.value}
Cliente: ${cliente.value}
Telefone: ${telefone.value}

💻 Sistema Atual: ${sistemaAtual.value}
➡️ Sistema Novo: ${sistemaNovo.value}
📍 Cidade: ${cidade.value}

📝 Descrição:
${descricao.value}

💰 Possui custo: ${custo.value}

📅 Data: ${data.value}
⏰ Horário: ${horario.value}

📌 Observações:
${obs.value}
    `;

    const numeroWhatsApp = "556284415319";
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank");
});
