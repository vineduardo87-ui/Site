
    function openTab(tabName, btn) {
        document.querySelectorAll('.section-panel').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.getElementById(tabName).classList.add('active');
        btn.classList.add('active');
    }

    function finalizar(canal) {
        const id = "ID-" + Math.floor(100000 + Math.random() * 900000);
        const area = document.getElementById('prot-' + canal);
        area.innerHTML = `
            <span style="font-size: 0.7rem; opacity: 0.8;">REGISTRO EFETUADO</span><br>
            <span style="font-size: 1.8rem; letter-spacing: 4px; font-weight: 900; color: white;">${id}</span><br>
            <p style="font-size: 0.75rem; margin-top: 10px;">Anote este código. Por motivos de segurança, esta sessão será destruída ao fechar o navegador.</p>
        `;
        area.style.display = 'block';
        area.scrollIntoView({behavior: 'smooth'});
    }

    function consultar() {
        const val = document.getElementById('input-prot').value;
        const display = document.getElementById('status-display');
        const status = [
            "REGISTRO RECEBIDO - AGUARDANDO TRIAGEM", 
            "PROCESSO EM ANÁLISE TÉCNICA", 
            "ENCAMINHADO PARA INVESTIGAÇÃO DE CAMPO", 
            "DILIGÊNCIA CONCLUÍDA - EM RELATÓRIO FINAL"
        ];
        
        if(val.startsWith("ID-") && val.length > 5) {
            const idx = val.length % status.length;
            display.innerText = "ESTADO: " + status[idx];
            display.style.display = "block";
        } else {
            const area = document.createElement('div');
            area.style.color = "#ef4444";
            area.innerText = "Formato de protocolo inválido.";
            display.parentElement.appendChild(area);
            setTimeout(() => area.remove(), 3000);
        }
    }
