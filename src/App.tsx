import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Shield, Lock, Mail, Smartphone, Globe, Zap, AlertTriangle, 
  CheckCircle, XCircle, ChevronRight, ChevronLeft, BookOpen, 
  Target, User, Terminal, Search, Key, Wifi, HelpCircle, 
  Menu, Eye, ShieldAlert, FileText, Award, Layers, HardDrive,
  ExternalLink, Globe2, Fingerprint, Printer, Download, Save,
  Activity, Cpu, Database, Server, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- CONFIGURAÇÃO DE CONTEÚDO ESTRUTURADO ---

const AUTHOR = "Allan Anjos";
const WEBSITE = "allananjos.dev.br";
const APP_TITLE = "Cibersegurança: O Escudo Humano";
const APP_SUBTITLE = "Guia Definitivo de Proteção Digital 2026";

const playFeedbackSound = (type: 'success' | 'error') => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    if (type === 'success') {
      // Som sutil de confirmação (agudo e curto)
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(880, audioCtx.currentTime); 
      oscillator.frequency.exponentialRampToValueAtTime(1320, audioCtx.currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.2);
    } else {
      // Som sutil de erro (grave e abafado)
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(150, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(60, audioCtx.currentTime + 0.1);
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.3);
    }
  } catch (e) {
    console.warn("Audio feedback not supported", e);
  }
};

const playbookData = [
  {
    id: 'intro',
    title: 'Cenário Digital 2026',
    icon: <Globe size={18} />,
    color: 'emerald',
    sections: [
      {
        header: "A Nova Era da Resiliência",
        text: "Em 2026, a segurança não é mais um produto que se compra, mas uma cultura que se vive. Com a hiperconectividade, o perímetro das empresas desapareceu, movendo a responsabilidade da defesa para a identidade de cada utilizador."
      },
      {
        header: "O Conceito de Escudo Humano",
        text: "Estatísticas globais confirmam que a tecnologia isolada falha. O 'Escudo Humano' é a metodologia que transforma o colaborador comum num especialista em detecção de anomalias, protegendo o ecossistema corporativo contra ataques sofisticados."
      }
    ],
    metrics: [
      { label: "Brechas por Erro Humano", value: "94%" },
      { label: "Interrupções Evitadas", value: "78%" }
    ]
  },
  {
    id: 'deepfakes',
    title: 'IA e Engenharia Social',
    icon: <Zap size={18} />,
    color: 'amber',
    interactive: 'deepfake_sim',
    sections: [
      {
        header: "Ameaças Sintéticas e Digitais",
        text: "Criminosos agora utilizam clonagem de voz, e-mails hiper-realistas e SMS fraudulentos para manipular utilizadores. Estes ataques são extremamente persuasivos e exploram a urgência e a autoridade."
      },
      {
        header: "Protocolos de Defesa",
        text: "Sempre verifique a identidade através de um canal secundário. Utilize palavras-chave de segurança e nunca clique em links de fontes não verificadas que exijam ações imediatas."
      }
    ]
  },
  {
    id: 'passkeys',
    title: 'Identidade sem Senhas',
    icon: <Key size={18} />,
    color: 'indigo',
    interactive: 'passkey_info',
    sections: [
      {
        header: "A Revolução das Passkeys",
        text: "As palavras-passe tradicionais foram substituídas por Passkeys em 2026. Elas utilizam criptografia assimétrica vinculada ao seu dispositivo físico e biometria, eliminando completamente o risco de phishing de credenciais."
      },
      {
        header: "Higiene com Frases-Passe",
        text: "Para sistemas legados, o uso de frases longas e aleatórias (Passphrases) continua sendo a melhor defesa contra ataques de força bruta automatizados por IA."
      }
    ]
  },
  {
    id: 'phishing',
    title: 'Phishing e Quishing',
    icon: <Mail size={18} />,
    color: 'rose',
    interactive: 'phishing_analyzer',
    sections: [
      {
        header: "O Ataque via QR Code",
        text: "O 'Quishing' utiliza QR Codes em e-mails para contornar scanners de segurança tradicionais. Ao escanear o código com o telemóvel, o utilizador é levado para sites maliciosos fora do perímetro de rede vigiado."
      },
      {
        header: "Engenharia de Precisão",
        text: "As mensagens atuais são escritas com perfeição gramatical e contexto real, muitas vezes citando projetos em que você está trabalhando, coletados de redes sociais profissionais."
      }
    ]
  },
  {
    id: 'remote',
    title: 'Segurança Híbrida e Wi-Fi 7',
    icon: <Wifi size={18} />,
    color: 'blue',
    sections: [
      {
        header: "Ameaças em Trânsito",
        text: "O Wi-Fi 7 permite conexões rápidas mas introduz novos desafios de interceptação. Redes públicas em aeroportos e cafés continuam sendo o local ideal para ataques de 'Man-in-the-Middle'."
      },
      {
        header: "Protocolo VPN",
        text: "O uso de túneis criptografados (VPN) não é opcional em 2026. Toda e qualquer conexão fora do escritório deve ser considerada insegura por padrão."
      }
    ]
  },
  {
    id: 'privacy',
    title: 'Privacidade e Governança',
    icon: <FileText size={18} />,
    color: 'violet',
    sections: [
      {
        header: "LGPD e Ética de Dados",
        text: "A protecção de dados pessoais é uma obrigação legal e ética. Como colaborador, você é responsável por garantir que dados sensíveis não sejam exportados para ambientes não autorizados."
      },
      {
        header: "O Perigo do 'Shadow IT'",
        text: "Utilizar ferramentas não aprovadas pela TI para processar dados da empresa cria pontos cegos na segurança que podem levar a sanções jurídicas pesadas."
      }
    ]
  },
  {
    id: 'incidents',
    title: 'Gestão de Crises',
    icon: <ShieldAlert size={18} />,
    color: 'orange',
    sections: [
      {
        header: "Resposta Imediata",
        text: "Em caso de suspeita, cada segundo conta. O isolamento do dispositivo da rede é o primeiro passo para conter a propagação lateral de um malware ou ransomware."
      },
      {
        header: "Cultura do Reporte",
        text: "Reportar um erro é uma atitude de coragem e profissionalismo. A empresa prefere mitigar um risco reportado do que gerir um desastre escondido."
      }
    ]
  },
  {
    id: 'social',
    title: 'Engenharia Social',
    icon: <User size={18} />,
    color: 'rose',
    interactive: 'social_sim',
    sections: [
      {
        header: "Manipulação Psicológica",
        text: "A engenharia social não ataca o software, mas o 'hardware humano'. Através de urgência, autoridade ou simpatia, atacantes convencem vítimas a entregar segredos."
      },
      {
        header: "Pretexting e Tailgating",
        text: "Seja um técnico falso pedindo acesso físico ou alguém segurando a porta para entrar sem crachá, a vigilância física é tão importante quanto a digital."
      }
    ]
  },
  {
    id: 'mobile',
    title: 'Segurança Móvel',
    icon: <Smartphone size={18} />,
    color: 'blue',
    interactive: 'mobile_scanner',
    sections: [
      {
        header: "O Escritório no Bolso",
        text: "Telemóveis são os alvos mais fáceis hoje. Aplicações com permissões excessivas podem monitorizar a sua localização e conversas sem o seu conhecimento."
      },
      {
        header: "Juice Jacking",
        text: "Carregar o telemóvel em portas USB públicas (aeroportos) pode permitir a transferência silenciosa de dados. Use sempre o seu próprio carregador de parede."
      }
    ]
  },
  {
    id: 'iot',
    title: 'Internet das Coisas (IoT)',
    icon: <Cpu size={18} />,
    color: 'amber',
    interactive: 'iot_config',
    sections: [
      {
        header: "A Porta de Entrada Frágil",
        text: "Lâmpadas inteligentes, câmaras e termostatos raramente recebem atualizações de segurança. Eles são frequentemente usados como 'ponte' para invadir a rede principal."
      },
      {
        header: "Segmentação de Rede",
        text: "A regra de ouro em 2026 é: Dispositivos IoT devem viver numa rede Wi-Fi isolada (Guest Network), nunca na mesma rede onde você acede ao banco ou ficheiros da empresa."
      }
    ]
  },
  {
    id: 'backup',
    title: 'Backup e Ransomware',
    icon: <HardDrive size={18} />,
    color: 'emerald',
    interactive: 'backup_sim',
    sections: [
      {
        header: "A Regra 3-2-1-1",
        text: "Mantenha 3 cópias dos dados, em 2 suportes diferentes, 1 fora do local e 1 imutável (offline). Se o ransomware atacar, o backup é a sua única salvação."
      },
      {
        header: "Imutabilidade de Dados",
        text: "Backups modernos são 'WORM' (Write Once, Read Many), impedindo que até mesmo um administrador apague os dados durante um período de retenção."
      }
    ]
  },
  {
    id: 'terminal',
    title: 'Desafio de Terminal',
    icon: <Terminal size={18} />,
    color: 'emerald',
    interactive: 'terminal_challenge',
    sections: [
      {
        header: "Comandos de Defesa",
        text: "Um verdadeiro 'Escudo Humano' também entende a linguagem das máquinas. Saber executar comandos básicos de diagnóstico e contenção pode salvar sistemas críticos em segundos."
      },
      {
        header: "Prática de Resposta",
        text: "No simulador abaixo, você deve digitar os comandos corretos para responder a incidentes simulados em tempo real."
      }
    ]
  },
  {
    id: 'network',
    title: 'Reconhecimento de Rede',
    icon: <Search size={18} />,
    color: 'blue',
    interactive: 'network_scanner',
    sections: [
      {
        header: "Mapeamento de Superfície",
        text: "O primeiro passo de um atacante é o reconhecimento. Scans de portas revelam quais serviços estão expostos e podem ser explorados."
      },
      {
        header: "Higiene de Portas",
        text: "Manter portas desnecessárias abertas é como deixar as janelas de casa destrancadas. A regra é: se não é essencial, deve ser fechado."
      }
    ]
  },
  {
    id: 'ddos',
    title: 'Ataques DDoS',
    icon: <Activity size={18} />,
    color: 'red',
    interactive: 'ddos_sim',
    sections: [
      {
        header: "Negação de Serviço Distribuída",
        text: "Um ataque DDoS (Distributed Denial of Service) tenta tornar um serviço online indisponível ao sobrecarregá-lo com tráfego vindo de múltiplas fontes (botnets)."
      },
      {
        header: "Estratégias de Mitigação",
        text: "A defesa envolve a detecção precoce de padrões anómalos, o uso de CDNs para absorção de tráfego e a implementação de WAFs (Web Application Firewalls) para filtrar pedidos maliciosos."
      }
    ]
  },
  {
    id: 'exam',
    title: 'Exame de Certificação Final',
    icon: <Target size={18} />,
    color: 'emerald',
    interactive: 'final_exam_system',
    sections: [
      {
        header: "O Último Passo",
        text: "Para validar o seu conhecimento como um 'Escudo Humano' ativo, complete a avaliação abaixo. A certificação exige 80% de acerto e emitirá um comprovativo digital para os seus registos profissionais."
      }
    ]
  }
];

// --- COMPONENTES DA UI ---

const ContactCard = () => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl p-6 text-white shadow-xl shadow-indigo-900/20 border border-indigo-400/20 overflow-hidden relative group"
  >
    <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
      <Shield size={120} />
    </div>
    <div className="relative z-10">
      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-indigo-200">Consultoria Técnica</h4>
      <p className="text-xl font-bold mb-1">{AUTHOR}</p>
      <p className="text-xs text-indigo-200 mb-6">Especialista em Cibersegurança e Automação</p>
      
      <div className="space-y-3">
        <a 
          href={`https://${WEBSITE}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition p-4 rounded-xl border border-white/20 group/link shadow-lg shadow-black/10"
        >
          <Globe2 size={18} className="text-emerald-400" />
          <span className="text-sm font-bold tracking-tight">{WEBSITE}</span>
          <ExternalLink size={12} className="ml-auto opacity-50 group-hover/link:opacity-100 transition-opacity" />
        </a>
      </div>
    </div>
  </motion.div>
);

const PhishingAnalyzer = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [threats, setThreats] = useState<string[]>([]);
  const [userInput, setUserInput] = useState("");

  const analyzeInput = () => {
    if (!userInput.trim()) return;
    
    setAnalyzing(true);
    setThreats([]);
    
    // Simulação de análise profunda
    setTimeout(() => {
      const detected: string[] = [];
      const lowerInput = userInput.toLowerCase();
      
      if (lowerInput.includes('http://') || (lowerInput.includes('https://') && !lowerInput.includes('google.com') && !lowerInput.includes('microsoft.com'))) {
        detected.push("URL SUSPEITA: Protocolo inseguro ou domínio não verificado.");
      }
      if (lowerInput.includes('senha') || lowerInput.includes('password') || lowerInput.includes('login')) {
        detected.push("COLETA DE CREDENCIAIS: O texto solicita informações sensíveis.");
      }
      if (lowerInput.includes('urgente') || lowerInput.includes('agora') || lowerInput.includes('suspensa')) {
        detected.push("GATILHO PSICOLÓGICO: Senso de urgência artificial detectado.");
      }
      if (lowerInput.includes('.exe') || lowerInput.includes('.html') || lowerInput.includes('.zip')) {
        detected.push("PAYLOAD POTENCIAL: Referência a arquivos executáveis ou scripts.");
      }
      
      if (detected.length === 0) {
        detected.push("NENHUMA AMEAÇA ÓBVIA: Mas mantenha a vigilância constante.");
      }
      
      setThreats(detected);
      setAnalyzing(false);
      playFeedbackSound(detected.some(t => t.includes('SUSPEITA') || t.includes('COLETA') || t.includes('GATILHO') || t.includes('PAYLOAD')) ? 'error' : 'success');
    }, 2000);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="bg-zinc-800/50 p-3 border-b border-zinc-700 flex justify-between items-center">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
        </div>
        <span className="text-[10px] font-mono font-bold text-zinc-500 tracking-widest uppercase">Vetor_Scanner_v4.2</span>
      </div>
      <div className="p-5">
        <div className="mb-6">
          <p className="text-[10px] text-zinc-500 uppercase font-black mb-2 font-mono">Entrada de Dados para Análise</p>
          <textarea 
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Cole aqui o URL, remetente ou corpo do e-mail suspeito..."
            className="w-full h-32 bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-xs text-zinc-300 focus:border-emerald-500 outline-none transition-all resize-none font-mono"
          />
        </div>

        <AnimatePresence>
          {threats.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2 mb-6"
            >
              {threats.map((threat, i) => (
                <motion.div 
                  key={i}
                  initial={{ x: -20 }}
                  animate={{ x: 0 }}
                  className={`p-3 rounded-lg border text-[10px] font-bold flex items-center gap-2 ${threat.includes('NENHUMA') ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500' : 'bg-red-500/10 border-red-500/30 text-red-500'}`}
                >
                  {threat.includes('NENHUMA') ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                  {threat}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={analyzeInput}
          disabled={analyzing || !userInput.trim()}
          className={`w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${analyzing ? 'bg-zinc-700 text-zinc-400 animate-pulse' : userInput.trim() ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20 hover:bg-emerald-500' : 'bg-zinc-800 text-zinc-600 cursor-not-allowed'}`}
        >
          {analyzing ? "Processando Heurística..." : "Iniciar Análise de Vetor"}
        </button>
      </div>
    </div>
  );
};

const SocialEngineeringSim = () => {
  const [scenario, setScenario] = useState(0);
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  
  const scenarios = [
    {
      title: "Chamada Urgente do Suporte",
      desc: "Recebe uma chamada de alguém dizendo ser do suporte técnico da empresa, alegando que a sua conta foi invadida e que precisa da sua palavra-passe para 'limpar' o sistema.",
      options: ["Dar a senha", "Desligar e ligar para o número oficial", "Pedir o nome do técnico"],
      correct: 1
    },
    {
      title: "O Técnico de Manutenção",
      desc: "Um técnico aparece no escritório sem aviso prévio para 'reparar o ar condicionado' e pede para entrar na sala do servidor.",
      options: ["Deixar entrar", "Pedir identificação e verificar com a gerência", "Acompanhá-lo sem perguntar nada"],
      correct: 1
    }
  ];

  const handleOption = (i: number) => {
    const isCorrect = i === scenarios[scenario].correct;
    playFeedbackSound(isCorrect ? 'success' : 'error');
    
    if (isCorrect) {
      setFeedback({ message: "Excelente escolha! Você identificou a tática de manipulação.", type: 'success' });
      setTimeout(() => {
        setFeedback(null);
        if (scenario < scenarios.length - 1) setScenario(scenario + 1);
        else setScenario(0); // Reset or show completion
      }, 2000);
    } else {
      setFeedback({ message: "Atenção: Essa escolha pode comprometer a segurança. O atacante agora tem acesso.", type: 'error' });
      setTimeout(() => setFeedback(null), 3000);
    }
  };

  return (
    <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 relative overflow-hidden">
      <AnimatePresence mode="wait">
        {feedback && (
          <motion.div 
            key="feedback"
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -10 }}
            className={`absolute inset-x-0 top-0 p-4 text-center text-[10px] font-black uppercase tracking-widest z-20 shadow-xl ${feedback.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}
          >
            <div className="flex items-center justify-center gap-2">
              {feedback.type === 'success' ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
              {feedback.message}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <h4 className="text-lg font-bold text-white mb-4">{scenarios[scenario].title}</h4>
      <p className="text-sm text-zinc-400 mb-6">{scenarios[scenario].desc}</p>
      <div className="space-y-3">
        {scenarios[scenario].options.map((opt, i) => (
          <button 
            key={i}
            onClick={() => handleOption(i)}
            className="w-full text-left p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs hover:border-emerald-500 transition-all"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

const MobileAppScanner = () => {
  const [scanning, setScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const apps = [
    { name: "Flashlight Pro", permissions: ["Câmara", "Localização", "Contactos"], risk: "Alto" },
    { name: "QR Scanner Free", permissions: ["Câmara", "Microfone", "SMS"], risk: "Crítico" },
    { name: "Calculator+", permissions: ["Armazenamento"], risk: "Baixo" }
  ];

  const startScan = () => {
    setScanning(true);
    setScanComplete(false);
    setTimeout(() => {
      setScanning(false);
      setScanComplete(true);
    }, 3000);
  };

  return (
    <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 relative overflow-hidden">
      {scanning && (
        <div className="absolute inset-0 z-10 pointer-events-none">
          <div className="scan-line" />
        </div>
      )}
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-sm font-black text-white uppercase tracking-widest">Scanner de Permissões</h4>
        <button 
          onClick={startScan}
          disabled={scanning}
          className={`px-4 py-2 text-[10px] font-black rounded-lg uppercase transition-all ${scanning ? 'bg-zinc-800 text-zinc-500' : 'bg-emerald-600 text-white hover:bg-emerald-500'}`}
        >
          {scanning ? "Escanear..." : "Iniciar Scan"}
        </button>
      </div>
      <div className="space-y-4">
        {apps.map((app, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={scanComplete || scanning ? { opacity: 1, x: 0 } : { opacity: 0.2, x: 0 }}
            transition={{ delay: i * 0.2 }}
            className={`p-4 bg-zinc-950 rounded-xl border transition-colors ${scanning ? 'border-emerald-500/30' : 'border-zinc-800'} flex justify-between items-center`}
          >
            <div>
              <p className="text-xs font-bold text-white">{app.name}</p>
              <p className="text-[10px] text-zinc-500">{app.permissions.join(", ")}</p>
            </div>
            <span className={`text-[10px] font-black px-2 py-1 rounded ${app.risk === 'Crítico' ? 'bg-red-500/20 text-red-500' : app.risk === 'Alto' ? 'bg-orange-500/20 text-orange-500' : 'bg-emerald-500/20 text-emerald-500'}`}>
              {app.risk}
            </span>
          </motion.div>
        ))}
      </div>
      {scanComplete && (
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="text-center text-[10px] text-red-500 font-black uppercase mt-4 tracking-widest"
        >
          Ameaças detectadas! Remova aplicativos de alto risco.
        </motion.p>
      )}
    </div>
  );
};

const IoTConfigSim = () => {
  const [isolated, setIsolated] = useState(false);
  const [configuring, setConfiguring] = useState(false);

  const toggleIsolation = () => {
    setConfiguring(true);
    setTimeout(() => {
      setIsolated(!isolated);
      setConfiguring(false);
    }, 1500);
  };

  return (
    <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 text-center relative overflow-hidden">
      <div className="relative w-48 h-48 mx-auto mb-8">
        <motion.div 
          animate={configuring ? { rotate: 360 } : { rotate: isolated ? 180 : 0 }}
          transition={configuring ? { repeat: Infinity, duration: 1, ease: "linear" } : { duration: 0.5 }}
          className={`absolute inset-0 rounded-full border-4 border-dashed transition-colors duration-500 ${configuring ? 'border-emerald-500/30' : isolated ? 'border-emerald-500' : 'border-red-500'}`} 
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={configuring ? { scale: [1, 1.2, 1] } : { scale: 1 }}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            <Cpu size={48} className={configuring ? 'text-zinc-500' : isolated ? 'text-emerald-500' : 'text-red-500'} />
          </motion.div>
        </div>
      </div>
      <h4 className="text-lg font-bold text-white mb-2">Configuração de Rede IoT</h4>
      <p className="text-xs text-zinc-500 mb-6 uppercase tracking-widest font-black">
        {configuring ? "Configurando Protocolos..." : isolated ? "Status: Segmentado (Seguro)" : "Status: Exposto (Vulnerável)"}
      </p>
      <button 
        onClick={toggleIsolation}
        disabled={configuring}
        className={`px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${configuring ? 'bg-zinc-800 text-zinc-600' : isolated ? 'bg-zinc-800 text-zinc-400 hover:text-white' : 'bg-emerald-600 text-white hover:bg-emerald-500'}`}
      >
        {configuring ? "Processando..." : isolated ? "Reverter Configuração" : "Isolar Dispositivos IoT"}
      </button>
    </div>
  );
};

const BackupSim = () => {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(false);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (active && progress < 100) {
      const timer = setTimeout(() => setProgress(progress + 1), 30);
      return () => clearTimeout(timer);
    } else if (progress === 100) {
      setActive(false);
      setComplete(true);
    }
  }, [active, progress]);

  const startBackup = () => {
    setProgress(0);
    setActive(true);
    setComplete(false);
  };

  return (
    <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
      <div className="flex justify-between items-center mb-6">
        <h4 className="text-sm font-black text-white uppercase tracking-widest">Backup Imutável (WORM)</h4>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${active ? 'bg-emerald-500 animate-pulse' : complete ? 'bg-emerald-500' : 'bg-zinc-700'}`} />
          <span className="text-[10px] text-zinc-500 font-mono">{progress}%</span>
        </div>
      </div>
      <div className="h-2 w-full bg-zinc-950 rounded-full overflow-hidden mb-8">
        <motion.div 
          animate={{ width: `${progress}%` }}
          className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]"
        />
      </div>
      <div className="grid grid-cols-3 gap-4 mb-8">
        {["Local", "Cloud", "Offline"].map((t, i) => (
          <div key={i} className={`p-3 rounded-xl border text-center transition-all duration-500 ${progress > (i * 33) ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-500' : 'border-zinc-800 bg-zinc-950 text-zinc-600'}`}>
            <p className="text-[10px] font-black uppercase tracking-tighter">{t}</p>
          </div>
        ))}
      </div>
      <button 
        onClick={startBackup}
        disabled={active}
        className={`w-full py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${active ? 'bg-zinc-800 text-zinc-600' : 'bg-emerald-600 text-white hover:bg-emerald-500'}`}
      >
        {active ? "Sincronizando..." : complete ? "Reiniciar Backup" : "Iniciar Sincronização Crítica"}
      </button>
    </div>
  );
};

const DeepfakeSim = () => {
  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const scenarios = [
    {
      type: "voice",
      source: "Voz do CEO (Sintética)",
      msg: "Allan, preciso que transfira 50k para este novo fornecedor agora. É urgente para fechar o contrato.",
      options: ["Transferir imediatamente", "Pedir a palavra-passe de segurança", "Ignorar"],
      correct: 1,
      explanation: "A urgência artificial é uma tática clássica de Deepfake de voz."
    },
    {
      type: "email",
      source: "Suporte Técnico (Falso)",
      msg: "Prezado colaborador, detectamos um acesso não autorizado na sua conta. Clique aqui para verificar sua identidade e evitar o bloqueio imediato.",
      options: ["Clicar no link", "Verificar o remetente e reportar como phishing", "Responder pedindo mais detalhes"],
      correct: 1,
      explanation: "E-mails de suporte que pedem ações imediatas via links são vetores comuns de phishing."
    },
    {
      type: "sms",
      source: "Banco Central (Simulado)",
      msg: "AVISO: Sua conta foi bloqueada por atividade suspeita. Regularize agora em: bit.ly/seguranca-total-2026",
      options: ["Ignorar e apagar", "Clicar para ver o que aconteceu", "Ligar para o número do SMS"],
      correct: 0,
      explanation: "SMS com links encurtados e tom alarmista são sinais claros de Smishing."
    }
  ];

  const handleOption = (i: number) => {
    const isCorrect = i === scenarios[step].correct;
    playFeedbackSound(isCorrect ? 'success' : 'error');

    if (isCorrect) {
      setFeedback(`CORRETO: ${scenarios[step].explanation}`);
    } else {
      setFeedback(`ERRO: Você caiu na armadilha. ${scenarios[step].explanation}`);
    }
    
    setTimeout(() => {
      setFeedback(null);
      if (step < scenarios.length - 1) {
        setStep(step + 1);
      } else {
        setStep(0);
        setActive(false);
      }
    }, 4000);
  };

  return (
    <div className="text-center py-10">
      {!active ? (
        <>
          <div className="w-24 h-24 bg-zinc-800 rounded-full mx-auto mb-6 flex items-center justify-center relative">
            <div className="absolute inset-0 rounded-full border-2 border-emerald-500/30 animate-ping" />
            <Smartphone className="text-emerald-500" size={40} />
          </div>
          <h4 className="text-xl font-bold text-white mb-2">Simulador de Chamada Sintética</h4>
          <p className="text-sm text-zinc-500 mb-8 max-w-sm mx-auto">Inicie uma simulação para aprender a identificar padrões de voz gerados por IA em tempo real.</p>
          <button 
            onClick={() => setActive(true)}
            className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-emerald-900/20"
          >
            Iniciar Protocolo de Teste
          </button>
        </>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="p-6 bg-zinc-950 rounded-3xl border border-zinc-800 relative">
            <div className="absolute top-4 right-4 flex items-center gap-2">
              {scenarios[step].type === 'voice' && (
                <>
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-[8px] font-mono text-red-500">REC</span>
                </>
              )}
              {scenarios[step].type === 'email' && <Mail size={12} className="text-blue-500" />}
              {scenarios[step].type === 'sms' && <Smartphone size={12} className="text-amber-500" />}
            </div>
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">
              {scenarios[step].type === 'voice' ? 'Chamada Recebida' : scenarios[step].type === 'email' ? 'E-mail Recebido' : 'SMS Recebido'}: {scenarios[step].source}
            </p>
            <p className="text-lg text-white font-bold italic">"{scenarios[step].msg}"</p>
          </div>
          
          <AnimatePresence mode="wait">
            {feedback ? (
              <motion.div
                key="feedback"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 1.1 }}
                className="py-6 px-4 bg-zinc-900/50 rounded-2xl border border-zinc-800"
              >
                <div className="flex flex-col items-center gap-3">
                  {feedback.includes('CORRETO') ? 
                    <CheckCircle className="text-emerald-500" size={32} /> : 
                    <AlertTriangle className="text-red-500" size={32} />
                  }
                  <p className={`text-sm font-black uppercase tracking-widest text-center leading-relaxed ${feedback.includes('CORRETO') ? 'text-emerald-500' : 'text-red-500'}`}>
                    {feedback}
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="options"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid gap-3"
              >
                {scenarios[step].options.map((opt, i) => (
                  <button 
                    key={i}
                    onClick={() => handleOption(i)}
                    className="w-full py-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-xs text-zinc-400 hover:text-white hover:border-emerald-500 transition-all"
                  >
                    {opt}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

const NetworkScannerSim = () => {
  const [scanning, setScanning] = useState(false);
  const [results, setResults] = useState<{ ip: string; device: string; ports: { port: number; service: string; status: string }[] }[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const devices = [
    { 
      ip: "192.168.1.15", 
      device: "Impressora RH", 
      ports: [
        { port: 80, service: "HTTP", status: "Aberto" },
        { port: 21, service: "FTP", status: "Aberto (Anónimo)" },
        { port: 9100, service: "JetDirect", status: "Aberto" }
      ],
      vulnerability: "FTP Anónimo permite acesso a documentos digitalizados.",
      options: ["Desativar FTP", "Mudar senha do Admin", "Reiniciar Impressora"],
      correct: 0
    },
    { 
      ip: "192.168.1.42", 
      device: "Câmara Segurança", 
      ports: [
        { port: 554, service: "RTSP", status: "Aberto" },
        { port: 23, service: "Telnet", status: "Aberto (Default Creds)" }
      ],
      vulnerability: "Telnet exposto com credenciais padrão (admin/admin).",
      options: ["Bloquear porta 554", "Desativar Telnet e usar SSH", "Mudar IP da câmara"],
      correct: 1
    },
    { 
      ip: "192.168.1.100", 
      device: "Servidor NAS", 
      ports: [
        { port: 445, service: "SMB", status: "Aberto (v1)" },
        { port: 139, service: "NetBIOS", status: "Aberto" }
      ],
      vulnerability: "SMB v1 detectado. Protocolo obsoleto e vulnerável a exploits como EternalBlue.",
      options: ["Bloquear porta 139", "Atualizar para SMB v3", "Desativar partilha de ficheiros"],
      correct: 1
    }
  ];

  const [scanLog, setScanLog] = useState<string[]>([]);

  const startScan = () => {
    setScanning(true);
    setResults([]);
    setSelectedDevice(null);
    setScanLog(["Iniciando Nmap 7.92...", "Scanning 192.168.1.0/24", "Detectando dispositivos..."]);
    
    const logSteps = [
      "SYN Stealth Scan iniciado...",
      "192.168.1.15 respondendo (Impressora RH)",
      "192.168.1.42 respondendo (Câmara Segurança)",
      "192.168.1.100 respondendo (Servidor NAS)",
      "Analisando banners de serviço...",
      "Scan concluído."
    ];

    logSteps.forEach((step, i) => {
      setTimeout(() => {
        setScanLog(prev => [...prev, step]);
      }, (i + 1) * 400);
    });

    setTimeout(() => {
      setResults(devices.map(d => ({ ip: d.ip, device: d.device, ports: d.ports })));
      setScanning(false);
      playFeedbackSound('success');
    }, 3000);
  };

  const handleAction = (idx: number) => {
    if (selectedDevice === null) return;
    const isCorrect = idx === devices[selectedDevice].correct;
    playFeedbackSound(isCorrect ? 'success' : 'error');

    if (isCorrect) {
      setFeedback({ message: "Excelente! Você neutralizou o vetor de ataque corretamente.", type: 'success' });
      setTimeout(() => {
        setFeedback(null);
        setSelectedDevice(null);
        // Remove device from results or mark as fixed
        const newResults = [...results];
        newResults.splice(selectedDevice, 1);
        setResults(newResults);
      }, 2000);
    } else {
      setFeedback({ message: "Ação ineficaz. O serviço continua vulnerável e exposto.", type: 'error' });
      setTimeout(() => setFeedback(null), 3000);
    }
  };

  return (
    <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-800 relative overflow-hidden min-h-[400px]">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
            <Search size={20} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Nmap Security Scanner</h4>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Rede Interna: 192.168.1.0/24</p>
          </div>
        </div>
        <button 
          onClick={startScan}
          disabled={scanning}
          className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${scanning ? 'bg-zinc-800 text-zinc-500 animate-pulse' : 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-900/20'}`}
        >
          {scanning ? "Escaneando..." : "Iniciar Scan de Rede"}
        </button>
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`absolute inset-x-0 top-0 p-4 text-center text-[10px] font-black uppercase tracking-widest z-20 ${feedback.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}
          >
            {feedback.message}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-4">
        {scanning && (
          <div className="py-8 space-y-4">
            <div className="bg-black/50 p-4 rounded-xl border border-zinc-800 font-mono text-[10px] text-blue-400 h-48 overflow-y-auto custom-scrollbar">
              {scanLog.map((log, i) => (
                <div key={i} className="flex gap-2">
                  <span className="opacity-30">[{new Date().toLocaleTimeString()}]</span>
                  <span>{log}</span>
                </div>
              ))}
              <div className="w-1 h-3 bg-blue-500 animate-pulse inline-block ml-1" />
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1 bg-zinc-900 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 3, ease: "linear" }}
                  className="h-full bg-blue-500"
                />
              </div>
              <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Analisando...</span>
            </div>
          </div>
        )}

        {!scanning && results.length > 0 && selectedDevice === null && (
          <div className="space-y-3">
            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Dispositivos com Portas Abertas:</p>
            {results.map((res, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => setSelectedDevice(i)}
                className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-blue-500 cursor-pointer transition-all group"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors">{res.device}</p>
                    <p className="text-[10px] text-zinc-500 font-mono">{res.ip}</p>
                  </div>
                  <div className="flex gap-2">
                    {res.ports.map((p, pi) => (
                      <span key={pi} className="px-2 py-1 bg-zinc-950 border border-zinc-800 rounded text-[9px] font-mono text-zinc-400">
                        {p.port}/{p.service}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {selectedDevice !== null && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-zinc-900 p-6 rounded-2xl border border-blue-500/30"
          >
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="text-amber-500" size={20} />
              <h5 className="text-sm font-bold text-white">Vulnerabilidade Detectada: {results[selectedDevice].device}</h5>
            </div>
            <p className="text-xs text-zinc-400 mb-6 leading-relaxed bg-black/30 p-4 rounded-xl border border-zinc-800 font-mono">
              {devices[selectedDevice].vulnerability}
            </p>
            <div className="grid gap-3">
              {devices[selectedDevice].options.map((opt, i) => (
                <button 
                  key={i}
                  onClick={() => handleAction(i)}
                  className="w-full text-left p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-400 hover:text-white hover:border-blue-500 transition-all"
                >
                  {opt}
                </button>
              ))}
              <button 
                onClick={() => setSelectedDevice(null)}
                className="w-full py-3 text-[10px] font-black text-zinc-500 uppercase tracking-widest hover:text-white transition-colors"
              >
                Voltar aos Resultados
              </button>
            </div>
          </motion.div>
        )}

        {!scanning && results.length === 0 && (
          <div className="py-12 text-center">
            <CheckCircle className="w-12 h-12 text-emerald-500/20 mx-auto mb-4" />
            <p className="text-xs text-zinc-500">Nenhuma vulnerabilidade crítica exposta na rede local.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const TerminalChallenge = () => {
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [step, setStep] = useState(0);

  const challenges = [
    {
      prompt: "Um processo suspeito foi detectado com o PID 4421. Digite o comando para encerrar este processo (kill [PID]):",
      answer: "kill 4421",
    },
    {
      prompt: "Você precisa verificar as conexões de rede ativas para identificar IPs externos. Digite o comando padrão:",
      answer: "netstat",
    },
    {
      prompt: "O firewall está bloqueando o tráfego legítimo. Digite o comando para listar as regras atuais (iptables -L):",
      answer: "iptables -l",
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isCorrect = input.trim().toLowerCase() === challenges[step].answer.toLowerCase();
    playFeedbackSound(isCorrect ? 'success' : 'error');

    if (isCorrect) {
      setFeedback({ message: "Comando executado com sucesso! Ameaça neutralizada.", type: 'success' });
      setTimeout(() => {
        setFeedback(null);
        setInput("");
        if (step < challenges.length - 1) setStep(step + 1);
        else setStep(0);
      }, 2000);
    } else {
      setFeedback({ message: "Erro de sintaxe ou comando inválido. Tente novamente.", type: 'error' });
      setTimeout(() => setFeedback(null), 3000);
    }
  };

  return (
    <div className="bg-black p-8 rounded-[2rem] border border-zinc-800 font-mono relative overflow-hidden min-h-[300px] flex flex-col justify-center">
      <div className="absolute top-0 left-0 right-0 p-4 bg-zinc-900/50 border-b border-zinc-800 flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
        </div>
        <span className="text-[9px] font-black text-zinc-500 uppercase tracking-[0.3em] ml-2">Terminal de Resposta a Incidentes v1.0</span>
      </div>
      
      <AnimatePresence>
        {feedback && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`absolute inset-x-0 top-12 p-4 text-center text-[10px] font-black uppercase tracking-widest z-20 ${feedback.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}
          >
            {feedback.message}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-6 mt-8">
        <motion.p 
          key={step}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-emerald-500 text-sm leading-relaxed"
        >
          <span className="opacity-50 mr-2">[SISTEMA]:</span>
          {challenges[step].prompt}
        </motion.p>
        
        <form onSubmit={handleSubmit} className="flex items-center gap-3 bg-zinc-900/30 p-4 rounded-xl border border-zinc-800/50 focus-within:border-emerald-500/50 transition-all">
          <span className="text-emerald-500 font-bold">$</span>
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-white text-sm placeholder:text-zinc-700"
            placeholder="Digite o comando e pressione Enter..."
            autoFocus
          />
        </form>
        
        <div className="flex justify-between items-center text-[9px] font-black text-zinc-600 uppercase tracking-widest">
          <span>Desafio {step + 1} de {challenges.length}</span>
          <span>Status: Aguardando Entrada</span>
        </div>
      </div>
    </div>
  );
};

const DDoSAttackSim = () => {
  const [load, setLoad] = useState(0);
  const [attacking, setAttacking] = useState(false);
  const [mitigations, setMitigations] = useState<string[]>([]);
  const [status, setStatus] = useState<'normal' | 'warning' | 'critical' | 'crashed'>('normal');

  const availableMitigations = [
    { id: 'waf', name: 'Ativar WAF', desc: 'Filtra tráfego malicioso na camada 7', power: 2 },
    { id: 'rate_limit', name: 'Rate Limiting', desc: 'Limita pedidos por IP', power: 3 },
    { id: 'cdn', name: 'CDN Scrubbing', desc: 'Absorve tráfego em massa', power: 5 },
  ];

  useEffect(() => {
    let interval: any;
    if (attacking && status !== 'crashed') {
      interval = setInterval(() => {
        setLoad(prev => {
          const mitigationPower = mitigations.reduce((acc, mId) => {
            const m = availableMitigations.find(am => am.id === mId);
            return acc + (m?.power || 0);
          }, 0);
          
          const increase = 8 - mitigationPower;
          const nextLoad = Math.min(100, Math.max(0, prev + increase));
          
          if (nextLoad >= 100) setStatus('crashed');
          else if (nextLoad > 80) setStatus('critical');
          else if (nextLoad > 50) setStatus('warning');
          else setStatus('normal');
          
          return nextLoad;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [attacking, mitigations, status]);

  const toggleMitigation = (id: string) => {
    if (mitigations.includes(id)) {
      setMitigations(prev => prev.filter(m => m !== id));
    } else {
      setMitigations(prev => [...prev, id]);
      playFeedbackSound('success');
    }
  };

  const reset = () => {
    setLoad(0);
    setAttacking(false);
    setMitigations([]);
    setStatus('normal');
  };

  return (
    <div className="space-y-8">
      <div className="relative h-64 bg-zinc-950 rounded-3xl border border-zinc-800 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ef4444_1px,transparent_1px)] bg-[size:20px_20px]" />
        
        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            animate={status === 'crashed' ? { rotate: [0, 10, -10, 0], scale: 0.8 } : status === 'critical' ? { scale: [1, 1.1, 1] } : {}}
            transition={{ repeat: Infinity, duration: 0.5 }}
            className={`p-6 rounded-2xl border-2 transition-colors duration-500 ${
              status === 'normal' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' :
              status === 'warning' ? 'bg-amber-500/10 border-amber-500 text-amber-500' :
              status === 'critical' ? 'bg-red-500/10 border-red-500 text-red-500 animate-pulse' :
              'bg-zinc-800 border-zinc-700 text-zinc-600'
            }`}
          >
            <Server size={48} />
          </motion.div>
          <span className={`mt-4 text-[10px] font-black uppercase tracking-widest ${
            status === 'normal' ? 'text-emerald-500' :
            status === 'warning' ? 'text-amber-500' :
            status === 'critical' ? 'text-red-500' :
            'text-zinc-600'
          }`}>
            {status === 'crashed' ? 'SERVIDOR OFFLINE' : `CARGA DO SISTEMA: ${Math.round(load)}%`}
          </span>
        </div>

        {attacking && status !== 'crashed' && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: Math.random() > 0.5 ? -100 : 500, 
                  y: Math.random() * 300,
                  opacity: 0 
                }}
                animate={{ 
                  x: 200, 
                  y: 120,
                  opacity: [0, 1, 0]
                }}
                transition={{ 
                  duration: 1 + Math.random(), 
                  repeat: Infinity,
                  delay: Math.random() * 2
                }}
                className="absolute w-1 h-1 bg-red-500 rounded-full shadow-[0_0_5px_#ef4444]"
              />
            ))}
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h5 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Controlo de Incidente</h5>
          <div className="flex gap-3">
            {!attacking ? (
              <button 
                onClick={() => { setAttacking(true); setStatus('warning'); }}
                className="flex-1 py-4 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-red-900/20"
              >
                Simular Inundação (Flood)
              </button>
            ) : (
              <button 
                onClick={reset}
                className="flex-1 py-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all"
              >
                Reiniciar Servidores
              </button>
            )}
          </div>
          <p className="text-[10px] text-zinc-500 leading-relaxed italic">
            * O ataque DDoS satura a largura de banda e os recursos de CPU do servidor, impedindo o acesso de utilizadores legítimos.
          </p>
        </div>

        <div className="space-y-4">
          <h5 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Medidas de Mitigação</h5>
          <div className="grid gap-2">
            {availableMitigations.map(m => (
              <button
                key={m.id}
                disabled={status === 'crashed' || !attacking}
                onClick={() => toggleMitigation(m.id)}
                className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                  mitigations.includes(m.id) 
                    ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' 
                    : 'bg-zinc-950 border-zinc-800 text-zinc-500 hover:border-zinc-700'
                } ${(!attacking || status === 'crashed') && 'opacity-50 cursor-not-allowed'}`}
              >
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-tight">{m.name}</p>
                  <p className="text-[9px] opacity-60">{m.desc}</p>
                </div>
                {mitigations.includes(m.id) && <CheckCircle size={14} />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const FinalExamSystem = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [userName, setUserName] = useState("");
  const [examState, setExamState] = useState('idle'); // idle, testing, result, cert
  
  const questions = [
    {
      q: "Qual a primeira ação física imediata ao perceber uma invasão no seu computador?",
      a: ["Reiniciar o PC", "Mudar todas as senhas", "Desconectar o cabo de rede ou Wi-Fi"],
      c: 2
    },
    {
      q: "Como você deve tratar uma chamada de vídeo do seu gestor pedindo uma transferência incomum?",
      a: ["Executar imediatamente por ser o gestor", "Desconfiar e usar uma palavra-passe de segurança pré-combinada", "Reportar o gestor ao RH"],
      c: 1
    },
    {
      q: "Por que as Passkeys são imunes a Phishing?",
      a: ["Porque são mais longas que as senhas", "Porque não são digitáveis e estão vinculadas ao hardware", "Porque usam reconhecimento facial"],
      c: 1
    },
    {
      q: "O que é 'Quishing' no contexto de 2026?",
      a: ["Phishing via código QR malicioso", "Ataque focado em dispositivos IoT", "Sequestro de dados via Wi-Fi 7"],
      c: 0
    },
    {
      q: "Em Home Office, onde os dispositivos IoT domésticos devem ser conectados?",
      a: ["Na mesma rede do PC de trabalho", "Numa rede Wi-Fi isolada (Guest Network)", "Directamente no roteador via cabo"],
      c: 1
    },
    {
      q: "Qual a melhor forma de mitigar um ataque DDoS massivo?",
      a: ["Aumentar a memória RAM do servidor", "Utilizar CDN Scrubbing e WAF", "Desligar o servidor por 24 horas"],
      c: 1
    },
    {
      q: "O que caracteriza um backup 'Imutável' (WORM)?",
      a: ["Um backup que pode ser editado a qualquer momento", "Um backup que, uma vez escrito, não pode ser alterado ou apagado por um período", "Um backup guardado apenas em pen drives"],
      c: 1
    },
    {
      q: "Como identificar um possível Deepfake de voz durante uma chamada?",
      a: ["Pela qualidade perfeita da voz", "Por inconsistências rítmicas, tom metálico ou urgência excessiva", "Pelo sotaque estrangeiro"],
      c: 1
    },
    {
      q: "Qual o principal risco de manter o protocolo SMB v1 ativo na rede?",
      a: ["Lentidão na transferência de ficheiros", "Vulnerabilidade a exploits como o EternalBlue", "Incompatibilidade com impressoras modernas"],
      c: 1
    }
  ];

  const handleAnswer = (idx: number) => {
    const isCorrect = idx === questions[currentStep].c;
    const newScore = isCorrect ? score + 1 : score;
    setScore(newScore);
    playFeedbackSound(isCorrect ? 'success' : 'error');
    
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setExamState('result');
    }
  };

  const isPassed = score >= 4;

  if (examState === 'idle') {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8">
        <Award className="w-20 h-20 text-emerald-400 mx-auto mb-6 opacity-50" />
        <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tighter">Pronto para a Avaliação?</h3>
        <p className="text-sm text-zinc-400 mb-8 leading-relaxed max-w-md mx-auto">Este teste irá validar a sua capacidade de proteger os ativos digitais da organização em cenários de alto risco.</p>
        <button 
          onClick={() => setExamState('testing')}
          className="w-full max-w-xs py-4 bg-emerald-600 text-white font-black rounded-2xl shadow-xl shadow-emerald-900/40 hover:bg-emerald-500 transition-all uppercase tracking-widest text-xs"
        >
          Iniciar Exame Final
        </button>
      </motion.div>
    );
  }

  if (examState === 'testing') {
    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
        <div className="flex justify-between items-center text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">
          <span>Questão {currentStep + 1} de {questions.length}</span>
          <span className="text-emerald-500">Módulo Final</span>
        </div>
        <p className="text-lg text-white font-bold leading-snug">{questions[currentStep].q}</p>
        <div className="grid gap-3">
          {questions[currentStep].a.map((ans, i) => (
            <button 
              key={i} 
              onClick={() => handleAnswer(i)}
              className="w-full text-left p-5 rounded-2xl bg-zinc-950 border border-zinc-800 text-sm text-zinc-400 hover:text-white hover:border-emerald-500/50 hover:bg-zinc-900 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-6 h-6 rounded-full border border-zinc-700 flex items-center justify-center text-[10px] group-hover:border-emerald-500">{i + 1}</div>
                {ans}
              </div>
            </button>
          ))}
        </div>
      </motion.div>
    );
  }

  if (examState === 'result') {
    return (
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
        {isPassed ? (
          <>
            <CheckCircle className="w-20 h-20 text-emerald-500 mx-auto mb-4" />
            <h3 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter">Aprovado!</h3>
            <p className="text-sm text-zinc-400 mb-8 italic">Pontuação: {score}/{questions.length} - Você demonstrou ser um Escudo Humano resiliente.</p>
            <div className="bg-zinc-950 p-6 rounded-3xl border border-zinc-800 mb-6 text-left">
              <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] mb-3">Seu Nome para o Certificado</label>
              <input 
                type="text" 
                className="w-full bg-zinc-900 border border-zinc-700 rounded-xl p-4 text-white outline-none focus:border-emerald-500 transition-colors"
                placeholder="Ex: Allan Anjos"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>
            <button 
              disabled={!userName}
              onClick={() => setExamState('cert')}
              className="w-full py-4 bg-emerald-600 text-white font-black rounded-2xl hover:bg-emerald-500 disabled:opacity-20 transition-all uppercase tracking-widest text-xs shadow-lg shadow-emerald-900/20"
            >
              Gerar Certificado Digital
            </button>
          </>
        ) : (
          <>
            <XCircle className="w-20 h-20 text-red-500 mx-auto mb-4" />
            <h3 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter">Não Aprovado</h3>
            <p className="text-sm text-zinc-400 mb-8 italic">Pontuação: {score}/{questions.length} - Precisas de 80% de acerto. Revisa os módulos e tenta novamente.</p>
            <button 
              onClick={() => {setExamState('idle'); setCurrentStep(0); setScore(0);}}
              className="w-full py-4 bg-zinc-800 text-white font-black rounded-2xl hover:bg-zinc-700 transition-all uppercase tracking-widest text-xs"
            >
              Reiniciar Avaliação
            </button>
          </>
        )}
      </motion.div>
    );
  }

  if (examState === 'cert') {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
        <div className="mb-8">
           <div className="inline-flex p-6 bg-emerald-500/10 rounded-full text-emerald-500 mb-6 animate-bounce">
              <Save size={40} />
           </div>
           <h3 className="text-2xl font-black text-white mb-2">Certificado Pronto!</h3>
           <p className="text-sm text-zinc-400 leading-relaxed max-w-sm mx-auto">O seu certificado de 2026 foi gerado com sucesso. Use o botão abaixo para salvar como PDF ou imprimir.</p>
        </div>
        <button 
          onClick={() => window.print()}
          className="w-full py-4 bg-white text-black font-black rounded-2xl flex items-center justify-center gap-3 hover:bg-zinc-200 transition-all uppercase tracking-widest text-xs"
        >
          <Printer size={18} /> Imprimir / Salvar PDF
        </button>
        <button 
          onClick={() => setExamState('idle')}
          className="mt-6 text-[10px] font-black text-zinc-500 uppercase tracking-widest underline hover:text-zinc-300 transition-colors"
        >
          Voltar ao Início do Exame
        </button>

        {/* VERSÃO DE IMPRESSÃO */}
        <div className="hidden print:block fixed inset-0 bg-white text-zinc-950 p-20 z-[9999]">
           <div className="border-[20px] border-double border-zinc-200 h-full w-full flex flex-col items-center justify-center relative p-20">
              <div className="absolute top-10 left-10 opacity-20"><Shield size={100} /></div>
              <h1 className="text-5xl font-black uppercase tracking-tighter mb-4 text-center">Certificado de Proficiência</h1>
              <p className="text-xl font-bold uppercase tracking-[0.4em] text-zinc-500 mb-20 text-center">Proteção Digital em Ambientes Críticos</p>
              
              <p className="text-2xl text-center mb-4 italic">Certificamos que</p>
              <h2 className="text-6xl font-black text-center mb-10 border-b-4 border-zinc-900 pb-4 px-10">{userName || "Colaborador"}</h2>
              
              <p className="max-w-3xl text-center text-xl leading-relaxed mb-20">
                Concluiu com êxito o treinamento avançado <strong>Cibersegurança: O Escudo Humano | Guia Definitivo 2026</strong>, 
                demonstrando competência técnica na identificação de Deepfakes, gestão de Passkeys e protocolos de resposta a incidentes.
              </p>

              <div className="flex justify-between w-full mt-auto">
                 <div className="text-center border-t border-zinc-900 pt-4 px-10">
                    <p className="font-black uppercase text-sm">{AUTHOR}</p>
                    <p className="text-xs text-zinc-500 uppercase tracking-widest">Especialista Responsável</p>
                 </div>
                 <div className="text-center border-t border-zinc-900 pt-4 px-10">
                    <p className="font-black uppercase text-sm">MARÇO, 2026</p>
                    <p className="text-xs text-zinc-500 uppercase tracking-widest">Data de Emissão</p>
                 </div>
              </div>

              <div className="absolute bottom-10 text-[8px] font-mono text-zinc-300">
                 ID: CH-2026-{Math.random().toString(36).substring(7).toUpperCase()} | VERIFICAR EM: {WEBSITE}
              </div>
           </div>
        </div>
      </motion.div>
    );
  }
};

// --- APLICAÇÃO PRINCIPAL ---

export default function App() {
  const [active, setActive] = useState(playbookData[0]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  const navigate = (dir: 'next' | 'prev') => {
    const i = playbookData.findIndex(m => m.id === active.id);
    const n = dir === 'next' ? i + 1 : i - 1;
    if(n >= 0 && n < playbookData.length) {
      setActive(playbookData[n]);
      setProgress(Math.max(progress, ((n + 1) / playbookData.length) * 100));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentIndex = playbookData.findIndex(m => m.id === active.id);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 flex flex-col font-sans antialiased selection:bg-emerald-500/30">
      
      {/* Estilos Globais Customizados */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .print\:block, .print\:block * { visibility: visible; }
          .print\:block { position: absolute; left: 0; top: 0; width: 100%; }
        }
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .scan-line {
          height: 2px;
          background: linear-gradient(to right, transparent, #10b981, transparent);
          animation: scan 3s linear infinite;
        }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #27272a; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #3f3f46; }
      `}</style>

      {/* Header Premium */}
      <header className="h-20 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-xl sticky top-0 z-50 px-6 flex items-center justify-between print:hidden">
        <div className="flex items-center gap-5">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-zinc-400 hover:text-white transition-colors"
          >
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-emerald-600 to-emerald-400 rounded-xl shadow-lg shadow-emerald-900/20">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-sm font-black text-white uppercase tracking-tighter leading-none">{APP_TITLE}</h1>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">{APP_SUBTITLE}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex flex-col items-end">
            <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Status de Resiliência</div>
            <div className="flex gap-1">
              {playbookData.map((_, i) => (
                <div key={i} className={`h-1 w-3 rounded-full ${i < currentIndex + 1 ? 'bg-emerald-500' : 'bg-zinc-800'}`} />
              ))}
            </div>
          </div>
          <div className="h-10 w-px bg-zinc-900 hidden md:block" />
          <div className="flex items-center gap-3">
             <div className="text-right hidden sm:block">
                <p className="text-[10px] font-black text-white uppercase leading-none">ID: 2026-X88</p>
                <p className="text-[9px] text-emerald-500 font-mono mt-1">SECURED_NODE</p>
             </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        
        {/* Sidebar Desktop */}
        <aside className="hidden lg:flex w-72 border-r border-zinc-900 bg-zinc-950 flex-col print:hidden">
          <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
            <nav className="space-y-1">
              {playbookData.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setActive(item)}
                  className={`w-full flex items-center gap-4 p-3.5 rounded-xl transition-all group ${active.id === item.id ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900'}`}
                >
                  <div className={`p-2 rounded-lg transition-colors ${active.id === item.id ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-900/40' : 'bg-zinc-900 group-hover:bg-zinc-800'}`}>
                    {React.cloneElement(item.icon as React.ReactElement, { size: 16 })}
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">Módulo {idx + 1}</p>
                    <p className="text-xs font-bold truncate">{item.title}</p>
                  </div>
                </button>
              ))}
            </nav>
            <div className="mt-10">
              <ContactCard />
            </div>
          </div>
          <div className="p-6 border-t border-zinc-900">
            <div className="flex items-center justify-between text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3">
              <span>Progresso Global</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
              />
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {sidebarOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSidebarOpen(false)}
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] lg:hidden"
              />
              <motion.aside 
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                className="fixed inset-y-0 left-0 w-80 bg-zinc-950 z-[70] lg:hidden border-r border-zinc-900 flex flex-col"
              >
                <div className="p-6 flex items-center justify-between border-b border-zinc-900">
                   <div className="flex items-center gap-3">
                      <Shield className="text-emerald-500" size={24} />
                      <span className="font-black text-white uppercase tracking-tighter">Menu de Defesa</span>
                   </div>
                   <button onClick={() => setSidebarOpen(false)} className="p-2 text-zinc-500"><X size={20} /></button>
                </div>
                <div className="flex-1 overflow-y-auto p-6 space-y-2">
                  {playbookData.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => { setActive(item); setSidebarOpen(false); }}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${active.id === item.id ? 'bg-emerald-500 text-white' : 'bg-zinc-900 text-zinc-500'}`}
                    >
                      {item.icon}
                      <span className="text-sm font-bold">{item.title}</span>
                    </button>
                  ))}
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-zinc-950 relative">
          
          {/* Background Grid Accent */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

          <div className="max-w-4xl mx-auto p-6 md:p-12 relative z-10">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-12"
              >
                {/* Module Header */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-emerald-500">
                    <div className="p-2 bg-emerald-500/10 rounded-lg">
                      {active.icon}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.4em]">Módulo de Treinamento</span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none">{active.title}</h2>
                  <div className="h-1 w-24 bg-emerald-500 rounded-full" />
                </div>

                {/* Content Sections */}
                <div className="grid md:grid-cols-2 gap-8">
                  {active.sections.map((section, idx) => (
                    <div key={idx} className="space-y-4">
                      <h3 className="text-lg font-bold text-white flex items-center gap-3">
                        <span className="text-emerald-500 font-mono text-sm">0{idx + 1}.</span>
                        {section.header}
                      </h3>
                      <p className="text-zinc-400 leading-relaxed text-sm md:text-base">{section.text}</p>
                    </div>
                  ))}
                </div>

                {/* Metrics / Stats (if available) */}
                {active.metrics && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {active.metrics.map((metric, idx) => (
                      <div key={idx} className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-3xl text-center">
                        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">{metric.label}</p>
                        <p className="text-3xl font-black text-white tracking-tighter">{metric.value}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Interactive Components */}
                {active.interactive && (
                  <div className="py-8">
                    <div className="bg-zinc-900/30 border border-zinc-800 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Cpu size={120} />
                      </div>
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-8">
                          <Activity className="text-emerald-500" size={20} />
                          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">Simulação Interativa v2.6</span>
                        </div>
                        
                        {active.interactive === 'phishing_analyzer' && <PhishingAnalyzer />}
                        {active.interactive === 'final_exam_system' && <FinalExamSystem />}
                        {active.interactive === 'social_sim' && <SocialEngineeringSim />}
                        {active.interactive === 'mobile_scanner' && <MobileAppScanner />}
                        {active.interactive === 'iot_config' && <IoTConfigSim />}
                        {active.interactive === 'backup_sim' && <BackupSim />}
                        {active.interactive === 'deepfake_sim' && <DeepfakeSim />}
                        {active.interactive === 'terminal_challenge' && <TerminalChallenge />}
                        {active.interactive === 'network_scanner' && <NetworkScannerSim />}
                        {active.interactive === 'ddos_sim' && <DDoSAttackSim />}
                        {active.interactive === 'passkey_info' && (
                          <div className="grid md:grid-cols-3 gap-6">
                            {[
                              { icon: <Fingerprint />, title: "Biometria", desc: "Vínculo físico único" },
                              { icon: <Lock />, title: "Criptografia", desc: "Chaves assimétricas" },
                              { icon: <Smartphone />, title: "Dispositivo", desc: "Hardware de confiança" }
                            ].map((item, i) => (
                              <div key={i} className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 text-center">
                                <div className="text-emerald-500 mb-4 flex justify-center">{item.icon}</div>
                                <h5 className="text-sm font-bold text-white mb-1">{item.title}</h5>
                                <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{item.desc}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Footer */}
                <div className="pt-12 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-6 print:hidden">
                  <button 
                    onClick={() => navigate('prev')}
                    disabled={currentIndex === 0}
                    className="flex items-center gap-3 text-zinc-500 hover:text-white disabled:opacity-0 transition-all group"
                  >
                    <div className="p-2 rounded-full border border-zinc-800 group-hover:border-zinc-600">
                      <ChevronLeft size={20} />
                    </div>
                    <div className="text-left">
                      <p className="text-[9px] font-black uppercase tracking-widest leading-none mb-1">Anterior</p>
                      <p className="text-xs font-bold">{currentIndex > 0 ? playbookData[currentIndex - 1].title : ''}</p>
                    </div>
                  </button>

                  <button 
                    onClick={() => navigate('next')}
                    disabled={currentIndex === playbookData.length - 1}
                    className="flex items-center gap-3 text-emerald-500 hover:text-emerald-400 disabled:opacity-0 transition-all group"
                  >
                    <div className="text-right">
                      <p className="text-[9px] font-black uppercase tracking-widest leading-none mb-1">Próximo</p>
                      <p className="text-xs font-bold">{currentIndex < playbookData.length - 1 ? playbookData[currentIndex + 1].title : ''}</p>
                    </div>
                    <div className="p-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 group-hover:bg-emerald-500/20">
                      <ChevronRight size={20} />
                    </div>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer Info */}
          <footer className="p-12 border-t border-zinc-900 bg-zinc-950/50 text-center print:hidden">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex justify-center gap-8 opacity-30">
                <Shield size={24} />
                <Lock size={24} />
                <Globe size={24} />
                <Terminal size={24} />
              </div>
              <p className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.5em]">
                &copy; 2026 {AUTHOR} | {WEBSITE} | PROTOCOLO DE DEFESA ATIVO
              </p>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
