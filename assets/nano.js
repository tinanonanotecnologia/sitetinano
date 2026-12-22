(() => {
  const mouse = matchMedia('(hover:hover) and (pointer:fine) and (forced-colors:none)');
  if (!mouse.matches) return;
  const tips = {
    topo:'Volte ao início para conhecer a Tinano.',
    solucoes:'Compare os serviços e veja qual resolve o problema do seu negócio.',
    ecossistema:'Veja como um contato do site vira atendimento e pedido no sistema.',
    processo:'Acompanhe as etapas da primeira conversa até as melhorias depois da entrega.',
    projetos:'Explore os sites que a Tinano criou para diferentes negócios.',
    blog:'Encontre tutoriais e dicas sobre tecnologia, segurança e IA.',
    contato:'Veja como conversar com a equipe sobre o seu projeto.',
    'Sites imersivos e landing pages':'Uma landing page apresenta uma oferta e leva o visitante a uma ação, como pedir um orçamento.',
    'Lojas com checkout no WhatsApp':'O cliente monta o carrinho no site e envia o pedido pronto pelo WhatsApp.',
    'Sistemas de gestão sob medida':'Uma venda pode atualizar o estoque e o financeiro sem digitar tudo de novo.',
    'Atendimento com IA':'Um assistente pode responder dúvidas comuns e ajudar a marcar horários.',
    'Cobrança e sucesso do cliente':'Lembretes automáticos ajudam a acompanhar vencimentos e manter contato após a venda.',
    'Apps e áreas do cliente':'Um portal permite ao cliente consultar pedidos ou documentos por conta própria.',
    'Identidade e presença digital':'Cores, marca e linguagem consistentes ajudam o público a reconhecer sua empresa.',
    Diagnóstico:'Primeiro identificamos onde você perde tempo ou clientes.',
    Protótipo:'Você testa uma prévia das telas antes da programação.',
    Desenvolvimento:'Aqui as telas ganham funções e são conectadas aos sistemas necessários.',
    'Evolução contínua':'Depois do lançamento, o uso real orienta ajustes e melhorias.'
  };
  const posts = {
    "5-ferramentas-ia-pequenos-negocios": "Veja como usar ChatGPT, Claude, Perplexity, ElevenLabs e Runway para criar posts e vídeos para sua empresa, com cinco exemplos de comandos para testar.",
    "everything-alternativas-gratuitas": "Conheça 47 ferramentas gratuitas e 5 jogos do projeto Everything. Encontre alternativas ao Excel, Photoshop, AutoCAD e Trello por categoria, com links e exemplos.",
    "cursos-gratuitos-inteligencia-artificial": "Conheça 10 sites para aprender IA de graça, com opções em português, exercícios práticos e dicas para verificar certificados e custos antes da inscrição.",
    "tripo-studio-threejs": "Aprenda a exportar modelos 3D em GLB, avaliar texturas 8K e decidir quando usar o Blender antes de publicar uma cena com Three.js.",
    "5-sites-gratuitos": "Veja em 50 segundos como editar fotos, juntar PDFs, criar fluxogramas, cortar áudio e comprimir imagens no navegador. Confira o passo a passo de cada ferramenta.",
    "50-ferramentas-de-ia": "Compare 50 ferramentas de inteligência artificial para programar, criar vídeos, tratar áudio, editar imagens e pesquisar. Veja como testar antes de escolher.",
    "50-ferramentas-para-windows": "Descubra 50 utilitários da Microsoft para organizar janelas, identificar arquivos em uso, investigar lentidão e entender o consumo de memória no Windows.",
    "80-ferramentas-kali-linux": "Consulte 80 ferramentas do Kali Linux por tarefa, da recuperação de arquivos à perícia digital. Entenda diferenças entre TestDisk, PhotoRec e Wireshark.",
    "onde-divulgar-extensoes-google-chrome": "Veja onde divulgar extensões do Google Chrome, como adaptar sua apresentação a cada comunidade e como medir visitas, cliques e instalações.",
    "seguranca-quantica-criptografia-pos-quantica": "Entenda o risco de ataques HNDL e veja como preparar VPNs, sites e sistemas da sua empresa para a criptografia pós-quântica.",
    "respiro-ram-extensao-chrome": "Conheça o Respiro RAM, extensão da Tinano para Google Chrome. Defina um limite de memória disponível e escolha quais sites podem ter abas pausadas.",
    "tinano-guia-extensao-criar-tutoriais": "Veja como criar tutoriais, manuais, apresentações e vídeos com o Tinano Guia. Acompanhe um exemplo de treinamento para equipes de suporte.",
    "extensoes-seo-google-chrome": "Aprenda a revisar título, descrição e conteúdo com uma extensão de SEO para Google Chrome. Veja um exemplo de página de serviço local.",
    "como-instalar-extensoes-google-chrome": "Veja como escolher uma extensão na Chrome Web Store, instalar no computador, fixar o ícone e resolver os problemas mais comuns.",
    "chrome-lento-extensoes-memoria-ram": "Compare a Economia de memória do Chrome com a pausa seletiva de abas e descubra quando faz sentido usar uma extensão como o Respiro RAM.",
    "extensao-gravar-tutorial-navegador": "Crie um guia visual com o Tinano Guia, desde a preparação de uma conta de teste até a revisão das capturas antes de compartilhar.",
    "permissoes-extensoes-chrome": "Entenda o acesso ao clicar, por site ou em todas as páginas. Aprenda a revisar permissões de extensões para navegadores com exemplos práticos."
};
  const terms = {
    seo:'Ajustes no site e no conteúdo para ajudar as pessoas a encontrar sua página nas buscas.',
    crm:'Sistema que reúne os contatos e o histórico de conversas e vendas de cada cliente.',
    ia:'Inteligência artificial permite que sistemas reconheçam padrões e executem tarefas como responder perguntas.',
    pwa:'Um site que pode ser instalado como aplicativo em dispositivos compatíveis.',
    ram:'Memória temporária usada pelos programas e abas que estão abertos.',
    'landing page':tips['Sites imersivos e landing pages'],
    checkout:'Etapa em que o cliente confere os itens e finaliza o pedido.',
    'extensão':'Um complemento que adiciona funções ao navegador.',
    leads:'Pessoas que demonstraram interesse no que a empresa oferece.'
  };
  const box = document.createElement('aside');
  box.id='nano-tip';
  box.hidden=true;
  box.innerHTML='<strong></strong><div></div>';
  document.body.append(box);
  const clean = s => (s || '').replace(/\s+/g,' ').trim();
  const read = (el,sel) => clean(el.querySelector(sel)?.textContent);
  function describe(el,selection=''){
    const heading=read(el,'h3,h2,h1');
    const key=selection.toLowerCase().replace(/^[.,!? ]+|[.,!? ]+$/g,'');
    if(key && Object.hasOwn(terms,key)) return [selection,terms[key]];
    const label=clean(el.textContent);
    const title=heading || label;
    if(Object.hasOwn(tips,title)) return [title,tips[title]];
    if(el.matches('.case')) return [heading,read(el,'.case-seg')+' • '+read(el,'.case-desc')];
    if(el.matches('.j-card')) return ['Sobre o artigo',posts[el.pathname.split('/').pop().replace(/\.html$/,'')] || read(el,'p') || heading];
    if(el.matches('summary')) return ['Pergunta frequente',el.parentElement.open?'Clique para recolher a resposta.':'Clique para ler a resposta.'];
    if(el.matches('a')){
      if(/wa\.me|whatsapp\.com/.test(el.hostname)) return ['WhatsApp','Abra uma conversa com a equipe da Tinano.'];
      const section=el.hash.slice(1) || (el.pathname==='/blog'?'blog':el.pathname==='/'?'topo':'');
      if(el.origin===location.origin && Object.hasOwn(tips,section)) return ['Navegação',tips[section]];
      if(el.protocol==='mailto:') return ['E-mail','Abre seu aplicativo de e-mail para escrever à Tinano.'];
      if(el.hostname) return ['Abrir página',el.hostname+el.pathname.replace(/\/$/,'')];
    }
    if(el.matches('.eco-step,.step')) return [heading,read(el,'p')];
    if(selection){
      const sentence=label.split(/(?<=[.!?])\s+/).find(s=>s.includes(selection) && s!==selection);
      return ['Contexto',sentence || read(el.closest('article,section,main') || document,'h1,h2,h3') || document.title];
    }
    return ['Nano',tips[el.closest('section')?.id]];
  }
  let timer,current,pinned=false;
  function hide(){
    clearTimeout(timer); current=null; pinned=false; box.hidden=true;
  }
  function place(x,y){
    const w=box.offsetWidth,h=box.offsetHeight;
    box.style.left=Math.max(8,Math.min(innerWidth-w-8,x+30))+'px';
    box.style.top=Math.max(8,y+h+58<innerHeight?y+49:y-h-16)+'px';
  }
  function show(el,x,y,text){
    const [title,msg]=describe(el,text);
    if(!msg || !mouse.matches) return;
    box.firstChild.textContent='Nano · '+title;
    box.lastChild.textContent=msg.length>155?msg.slice(0,155).replace(/\s+\S*$/,'')+'…':msg;
    box.hidden=false;
    place(x,y);
  }
  const skip='input,textarea,select,video,[contenteditable],form';
  document.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||e.buttons||pinned) return;
    const el=e.target.closest(skip)?null:e.target.closest('.j-card,a[href],summary,.hcard,.case,.step,.eco-step,section h2');
    if(el!==current) hide();
    if(!el) return;
    current=el;
    if(!box.hidden) return place(e.clientX,e.clientY);
    clearTimeout(timer);
    timer=setTimeout(()=>show(el,e.clientX,e.clientY),550);
  });
  document.addEventListener('pointerup',e=>{
    if(e.pointerType!=='mouse'||e.button!==0||e.target.closest(skip)) return;
    const s=getSelection(),text=clean(s.toString());
    if(!text || s.isCollapsed || s.anchorNode.parentElement?.closest(skip)) return;
    const el=s.anchorNode.parentElement?.closest('.hcard,.case,.j-card,.step,.eco-step,p,li,h1,h2,h3,section,article');
    if(!el) return;
    hide();
    show(el,e.clientX,e.clientY,text);
    pinned=!box.hidden;
  });
  document.addEventListener('pointerdown',hide,true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape') hide()});
  document.addEventListener('pointerleave',hide);
  window.addEventListener('scroll',hide,true);
  window.addEventListener('blur',hide);
  window.addEventListener('resize',hide);
})();
