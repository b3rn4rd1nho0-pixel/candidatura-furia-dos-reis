// Seu Webhook já está configurado aqui
const WEBHOOK_URL = "https://discord.com/api/webhooks/1578503925924110336/9QhCk-1a-Wu_b1rbGEE_z2ILVedpzX3WxmgBJuA5dKKLv_fVzRlmpwR8Y4i4rLDSE6k9";

const form = document.getElementById('formulario');
const btnEnviar = document.getElementById('btn-enviar');
const formBox = document.getElementById('form-box');
const successBox = document.getElementById('success-box');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  btnEnviar.innerText = "Enviando Corvo...";
  btnEnviar.disabled = true;

  // Pega todas as respostas do formulário
  const q1 = document.getElementById('q1').value;
  const q2 = document.getElementById('q2').value;
  const q3 = document.getElementById('q3').value;
  const q4 = document.getElementById('q4').value;
  const q5 = document.getElementById('q5').value;
  const q6 = document.getElementById('q6').value;
  const q7 = document.getElementById('q7').value;
  const q8 = document.getElementById('q8').value;
  const q9 = document.getElementById('q9').value;
  const q10 = document.getElementById('q10').value;

  // Monta a mensagem no Discord (Embed)
  const dados = {
    username: "Fúria dos Reis - Recrutamento",
    avatar_url: "https://i.imgur.com/Q3YtL0e.png", // Ícone de corvo
    embeds: [{
      title: `🐉 Nova Candidatura: ${q1}`,
      color: 11665433, // Cor vermelho sangue
      fields: [
        { name: "👤 Personagem Desejado", value: q1 || "Não informado" },
        { name: "❓ Por que este personagem?", value: q2 || "Não informado" },
        { name: "🎭 Capacidade de Interpretação", value: q3 || "Não informado" },
        { name: "🧠 Personalidade (Virtudes/Defeitos)", value: q4 || "Não informado" },
        { name: "⚔️ Conflito (Pessoal vs Familiar)", value: q5 || "Não informado" },
        { name: "🗺️ Objetivos e Planos", value: q6 || "Não informado" },
        { name: "🤝 Relações Políticas e Pessoais", value: q7 || "Não informado" },
        { name: "⏳ Disponibilidade", value: q8 || "Não informado" },
        { name: "📜 Por que deve ser escolhido?", value: q9 || "Não informado" },
        { name: "💬 Discord", value: q10 || "Não informado" }
      ],
      footer: { text: "Aguarda a análise do Conselho" },
      timestamp: new Date()
    }]
  };

  // Envia os dados para o Discord
  fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados)
  })
  .then(response => {
    if (response.ok) {
      // Se der certo, esconde o formulário e mostra a tela de sucesso
      formBox.style.display = 'none';
      successBox.style.display = 'block';
    } else {
      alert("Erro ao enviar. Verifique se o Webhook está correto.");
      btnEnviar.innerText = "Enviar Candidatura";
      btnEnviar.disabled = false;
    }
  })
  .catch(error => {
    alert("Erro de conexão. Tente novamente.");
    btnEnviar.innerText = "Enviar Candidatura";
    btnEnviar.disabled = false;
  });
});
