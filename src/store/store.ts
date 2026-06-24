import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface PlayerState {
  level: number;
  xp: number;
  nextLevelXp: number;
  focus: number;
  energy: number;
  influence: number;
  coins: number;
}

export interface Skill {
  name: string;
  level: number;
  xp: number;
}

export interface Quest {
  id: number;
  title: string;
  xp: number;
  coins: number;
  completed?: boolean;
  type: 'daily' | 'bonus' | 'levelup';
  skill?: string;
  penalty?: boolean;
  energyType?: 'mental' | 'physical';
  energyCost?: number;
}

export interface StoreItem {
  id: number;
  title: string;
  description: string;
  cost: number;
}

export interface Perk {
  id: number;
  name: string;
  description: string;
  acquired: boolean;
}

export interface Blueprint {
  id: number;
  name: string;
  desc: string;
  requiredPerks: number[];
}

export interface Bot extends Blueprint {
  rank: string;
  status: string;
}

export interface SystemMessage {
  title: string;
  subtitle: string;
}

export interface SystemStore {
  player: PlayerState;
  skills: Record<string, Skill>;
  quests: Quest[];
  perks: Perk[];
  bots: Bot[];
  blueprints: Blueprint[];
  storeItems: StoreItem[];
  bossState: { status: 'idle' | 'fighting' | 'failed' | 'ai_feedback'; activeBlueprintId: number | null };
  systemMessage: SystemMessage | null;

  // Actions
  setSystemMessage: (msg: SystemMessage | null) => void;
  showSystemMessage: (title: string, subtitle: string) => void;
  completeQuest: (id: number) => void;
  purchasePerk: (perkId: number) => void;
  purchaseStoreItem: (itemId: number) => void;
  initiateBossFight: (blueprintId: number) => void;
  recordBossVictory: () => void;
  recordBossFailure: () => void;
  generateAIFeedback: () => void;
  acceptPenalty: () => void;
  endDay: () => void;
  upgradeBotRank: (botId: number) => void;

  // Admin CRUD Actions
  addQuest: (quest: Omit<Quest, 'id'>) => void;
  updateQuest: (quest: Quest) => void;
  deleteQuest: (id: number) => void;

  addSkill: (key: string, skill: Skill) => void;
  updateSkill: (key: string, skill: Skill) => void;
  deleteSkill: (key: string) => void;

  addPerk: (perk: Omit<Perk, 'id'>) => void;
  updatePerk: (perk: Perk) => void;
  deletePerk: (id: number) => void;

  addBlueprint: (blueprint: Omit<Blueprint, 'id'>) => void;
  updateBlueprint: (blueprint: Blueprint) => void;
  deleteBlueprint: (id: number) => void;

  addStoreItem: (item: Omit<StoreItem, 'id'>) => void;
  updateStoreItem: (item: StoreItem) => void;
  deleteStoreItem: (id: number) => void;
}

export const useSystemStore = create<SystemStore>()(
  persist(
    (set, get) => ({
      player: {
        level: 1,
        xp: 0,
        nextLevelXp: 100,
        focus: 100,
        energy: 100,
        influence: 30,
        coins: 0,
      },
      skills: {
        health: { name: 'Nutrição & Condicionamento Físico', level: 1, xp: 0 },
        english: { name: 'Língua Inglesa', level: 1, xp: 0 },
        tech: { name: 'Engenharia de Software', level: 1, xp: 0 },
        negotiation: { name: 'Negociação & Oratória', level: 1, xp: 0 },
        administration: { name: 'Administração', level: 1, xp: 0 },
        ecosystem: { name: 'Ecossistema', level: 1, xp: 0 },
      },
      quests: [
        { id: 1, title: 'Fazer sua oração', xp: 30, coins: 10, type: 'daily', penalty: true },
        { id: 2, title: 'Treino físico', xp: 30, coins: 50, type: 'daily', skill: 'health', energyType: 'physical', energyCost: 30, penalty: true },
        { id: 3, title: 'Estudar Inglês', xp: 30, coins: 30, type: 'daily', skill: 'english', energyType: 'mental', energyCost: 10, penalty: true },
        { id: 4, title: 'Trabalhar em algum projeto', xp: 50, coins: 100, type: 'daily', skill: 'ecosystem', penalty: true },
        { id: 5, title: 'Estudar Tecnologia ou Negócios', xp: 50, coins: 100, type: 'daily', penalty: true },
        { id: 6, title: 'Bater meta de hidratação', xp: 50, coins: 100, type: 'daily', skill: 'health', penalty: true },
        { id: 7, title: 'Terminar o dia abaixo das 2k kcal', xp: 100, coins: 100, type: 'daily', skill: 'health', penalty: true },

        { id: 8, title: 'Levantar antes das 8:30', xp: 50, coins: 100, type: 'bonus', skill: 'health' },
        { id: 9, title: 'Pegar 15min de Sol', xp: 10, coins: 20, type: 'bonus', skill: 'health' },
        { id: 10, title: 'Alimentar Amayori', xp: 10, coins: 10, type: 'bonus', energyType: 'physical', energyCost: 5 },
        { id: 11, title: 'Alimentar os gatos', xp: 10, coins: 10, type: 'bonus', energyType: 'physical', energyCost: 5 },
        { id: 12, title: 'Alimentar os frangos', xp: 10, coins: 10, type: 'bonus', energyType: 'physical', energyCost: 15 },
        { id: 13, title: 'Pegar 15min de Sol', xp: 30, coins: 15, type: 'bonus', skill: 'health' },
        { id: 14, title: 'Beber 1 copo grande de água', xp: 1, coins: 5, type: 'bonus', skill: 'health' },
        { id: 15, title: 'Beber 1 copo grande de água', xp: 1, coins: 5, type: 'bonus', skill: 'health' },
        { id: 16, title: 'Beber 1 copo grande de água', xp: 1, coins: 5, type: 'bonus', skill: 'health' },
        { id: 17, title: 'Beber 1 copo grande de água', xp: 1, coins: 5, type: 'bonus', skill: 'health' },
        { id: 18, title: 'Café da manhã com menos de 300kcal', xp: 20, coins: 50, type: 'bonus', skill: 'health' },
        { id: 19, title: 'Almoço com menos de 450kcal', xp: 20, coins: 50, type: 'bonus', skill: 'health' },
        { id: 20, title: 'Café da tarde com menos de 300kcal', xp: 20, coins: 50, type: 'bonus', skill: 'health' },
        { id: 21, title: 'Jantar com menos de 450kcal', xp: 20, coins: 50, type: 'bonus', skill: 'health' },
        { id: 22, title: 'Fazer melhorias na casa, pátio ou carro', xp: 10, coins: 200, type: 'bonus', energyType: 'physical', energyCost: 50 },

        { id: 23, title: 'Estudar IA ou programação', xp: 50, coins: 50, type: 'levelup', skill: 'tech', energyType: 'mental', energyCost: 30 },
        { id: 24, title: 'Estudar Negociação ou Oratória', xp: 50, coins: 50, type: 'levelup', skill: 'negotiation', energyType: 'mental', energyCost: 30 },
        { id: 25, title: 'Estudar Administração', xp: 50, coins: 50, type: 'levelup', skill: 'administration', energyType: 'mental', energyCost: 30 },
        { id: 26, title: 'Trabalhar na criação de um perk, bot ou produto (+1h)', xp: 50, coins: 150, type: 'levelup', skill: 'ecosystem', energyType: 'mental', energyCost: 50 },
        { id: 27, title: 'Trabalhar na criação de um bot (+1h)', xp: 50, coins: 150, type: 'levelup', skill: 'ecosystem', energyType: 'mental', energyCost: 50 },
        { id: 28, title: 'Trabalhar na criação de um produto (+1h)', xp: 50, coins: 150, type: 'levelup', skill: 'ecosystem', energyType: 'mental', energyCost: 50 },
      ],
      perks: [
        { id: 2, name: 'O Mensageiro (APIs WhatsApp/Telegram)', description: 'Capacidade de criar sistemas que se comunicam com você.', acquired: false },
        { id: 1, name: 'Lógica Concorrente (Goroutines)', description: 'Domínio na execução paralela de processos usando a linguagem Go.', acquired: false },
        { id: 3, name: 'Sentinela de Dados (Web Scraping)', description: 'Habilidade de raspar e analisar dados de sites na web.', acquired: false },
        { id: 4, name: 'Multi Tenant', description: 'Habilidade de criar sistemas que atendem múltiplos clientes com dados isolados mas com um único custo de servidor.', acquired: true },
      ],
      bots: [],
      blueprints: [
        { id: 201, name: 'Analista Financeiro', desc: 'Construir robô que faz web scraping da B3 e notifica oportunidades.', requiredPerks: [2, 3] },
        { id: 202, name: 'CryptoBoy', desc: 'Robô para monitorar criptomoedas e notificar oportunidades.', requiredPerks: [1] },
        { id: 203, name: 'Vendedor', desc: 'Robô para fazer vendas de produtos ou serviços.', requiredPerks: [] },
        { id: 204, name: 'LeadHunter', desc: 'Robô para procurar e organizar leads.', requiredPerks: [] },
      ],
      storeItems: [
        { id: 1, title: '1 Hora de Ócio', description: 'Tempo livre sem culpa.', cost: 50 },
        { id: 2, title: 'Jogar Videogame', description: '1 hora de gameplay em qualquer jogo.', cost: 100 },
        { id: 3, title: 'Comprar Jogo Novo', description: 'Permissão para adquirir um game que você queria.', cost: 3000 },
        { id: 4, title: 'Refeição Livre', description: 'Pode furar a dieta em uma refeição sem culpa.', cost: 1500 },
        { id: 5, title: 'Refeições sem anotações', description: 'Pode comer livremente sem anotar as calorias durante três dias.', cost: 1500 },
      ],
      bossState: { status: 'idle', activeBlueprintId: null },
      systemMessage: null,

      setSystemMessage: (msg) => set({ systemMessage: msg }),

      showSystemMessage: (title, subtitle) => {
        set({ systemMessage: { title, subtitle } });
        setTimeout(() => set({ systemMessage: null }), 3000);
      },

      completeQuest: (id) => {
        const { quests, player, skills, showSystemMessage } = get();
        const quest = quests.find((q) => q.id === id);
        if (!quest || quest.completed) return;

        const updatedQuests = quests.map((q) => (q.id === id ? { ...q, completed: true } : q));
        let newXp = player.xp + quest.xp;
        let newPlayer = { ...player, coins: player.coins + quest.coins };

        if (quest.energyType && quest.energyCost) {
          if (quest.energyType === 'mental') {
            newPlayer.focus -= quest.energyCost;
          } else if (quest.energyType === 'physical') {
            newPlayer.energy -= quest.energyCost;
          }
        }

        let updatedSkills = { ...skills };
        if (quest.skill && updatedSkills[quest.skill]) {
          const skillObj = updatedSkills[quest.skill];
          let newSkillXp = skillObj.xp + quest.xp;
          let newSkillLevel = skillObj.level;

          if (newSkillXp >= 100) {
            newSkillLevel += Math.floor(newSkillXp / 100);
            newSkillXp = newSkillXp % 100;
          }

          updatedSkills[quest.skill] = {
            ...skillObj,
            level: newSkillLevel,
            xp: newSkillXp
          };
        }

        if (newXp >= player.nextLevelXp) {
          newPlayer = {
            ...newPlayer,
            level: player.level + 1,
            xp: newXp - player.nextLevelXp,
            nextLevelXp: player.nextLevelXp,
          };
          showSystemMessage('NÍVEL ACIMA', `+${quest.coins} Coins`);
        } else {
          newPlayer.xp = newXp;
          showSystemMessage('MISSÃO CONCLUÍDA', `+${quest.xp} XP | +${quest.coins} Coins`);
        }

        set({ quests: updatedQuests, player: newPlayer, skills: updatedSkills });
      },

      purchasePerk: (perkId) => {
        const { perks, showSystemMessage } = get();
        const perk = perks.find((p) => p.id === perkId);

        if (perk && !perk.acquired) {
          const updatedPerks = perks.map((p) => (p.id === perkId ? { ...p, acquired: true } : p));
          set({
            perks: updatedPerks,
          });
          showSystemMessage('VANTAGEM ADQUIRIDA', `Novo Perk Desbloqueado`);
        }
      },

      purchaseStoreItem: (itemId) => {
        const { storeItems, player, showSystemMessage } = get();
        const item = storeItems.find((i) => i.id === itemId);

        if (item && player.coins >= item.cost) {
          set({
            player: { ...player, coins: player.coins - item.cost }
          });
          showSystemMessage('COMPRA REALIZADA', `${item.title} adquirido!`);
        } else if (item) {
          showSystemMessage('COINS INSUFICIENTES', `Você precisa de ${item.cost} Coins.`);
        }
      },

      initiateBossFight: (blueprintId) => {
        set({ bossState: { status: 'fighting', activeBlueprintId: blueprintId } });
      },

      recordBossVictory: () => {
        const { blueprints, bots, bossState, showSystemMessage } = get();
        const blueprint = blueprints.find((b) => b.id === bossState.activeBlueprintId);
        if (!blueprint) return;

        const updatedBlueprints = blueprints.filter((b) => b.id !== blueprint.id);
        const updatedBots = [...bots, { ...blueprint, status: 'Ativo', rank: 'E' }];

        set({
          blueprints: updatedBlueprints,
          bots: updatedBots,
          bossState: { status: 'idle', activeBlueprintId: null },
        });
        showSystemMessage('ERGA-SE', `Bot [${blueprint.name}] adicionado à Legião.`);
      },

      recordBossFailure: () => {
        const { bossState, showSystemMessage } = get();
        set({ bossState: { ...bossState, status: 'failed' } });
        showSystemMessage('FALHA NA FORJA', 'Análise de sistema necessária.');
      },

      upgradeBotRank: (botId) => {
        const { bots, showSystemMessage } = get();
        const rankProgression: Record<string, string> = { 'E': 'D', 'D': 'C', 'C': 'B', 'B': 'A', 'A': 'S' };

        const updatedBots = bots.map(bot => {
          if (bot.id === botId && rankProgression[bot.rank]) {
            return { ...bot, rank: rankProgression[bot.rank] };
          }
          return bot;
        });

        set({ bots: updatedBots });
        const bot = bots.find(b => b.id === botId);
        if (bot && rankProgression[bot.rank]) {
          showSystemMessage('SISTEMA APRIMORADO', `${bot.name} alcançou Rank ${rankProgression[bot.rank]}!`);
        }
      },

      generateAIFeedback: () => {
        const { bossState } = get();
        set({ bossState: { ...bossState, status: 'ai_feedback' } });
      },

      acceptPenalty: () => {
        const { showSystemMessage } = get();
        set({ bossState: { status: 'idle', activeBlueprintId: null } });
        showSystemMessage('PENALIDADE ACEITA', 'Missões preparatórias geradas.');
      },

      endDay: () => {
        const { quests, player, showSystemMessage } = get();
        let penaltyXp = 0;

        const updatedQuests = quests.map((q) => {
          if (!q.completed && q.penalty) {
            penaltyXp += q.xp * 2;
          }

          return { ...q, completed: false };
        });

        let newXp = Math.max(0, player.xp - penaltyXp);

        set({
          quests: updatedQuests,
          player: { ...player, xp: newXp, focus: 100, energy: 100 }
        });

        if (penaltyXp > 0) {
          showSystemMessage('DIA FINALIZADO', `Penalidade aplicada: -${penaltyXp} XP`);
        } else {
          showSystemMessage('DIA FINALIZADO', 'Missões diárias e bônus resetadas.');
        }
      },

      // Admin CRUD Implementations
      addQuest: (quest) => {
        const { quests } = get();
        const nextId = quests.length > 0 ? Math.max(...quests.map(q => q.id)) + 1 : 1;
        set({ quests: [...quests, { ...quest, id: nextId }] });
      },
      updateQuest: (quest) => {
        const { quests } = get();
        set({ quests: quests.map(q => q.id === quest.id ? quest : q) });
      },
      deleteQuest: (id) => {
        const { quests } = get();
        set({ quests: quests.filter(q => q.id !== id) });
      },

      addSkill: (key, skill) => {
        const { skills } = get();
        set({ skills: { ...skills, [key]: skill } });
      },
      updateSkill: (key, skill) => {
        const { skills } = get();
        set({ skills: { ...skills, [key]: skill } });
      },
      deleteSkill: (key) => {
        const { skills } = get();
        const newSkills = { ...skills };
        delete newSkills[key];
        set({ skills: newSkills });
      },

      addPerk: (perk) => {
        const { perks } = get();
        const nextId = perks.length > 0 ? Math.max(...perks.map(p => p.id)) + 1 : 1;
        set({ perks: [...perks, { ...perk, id: nextId }] });
      },
      updatePerk: (perk) => {
        const { perks } = get();
        set({ perks: perks.map(p => p.id === perk.id ? perk : p) });
      },
      deletePerk: (id) => {
        const { perks } = get();
        set({ perks: perks.filter(p => p.id !== id) });
      },

      addBlueprint: (blueprint) => set((state) => ({ blueprints: [...state.blueprints, { ...blueprint, id: Date.now() }] })),
      updateBlueprint: (blueprint) =>
        set((state) => ({
          blueprints: state.blueprints.map((b) => (b.id === blueprint.id ? blueprint : b)),
        })),
      deleteBlueprint: (id) => {
        const { blueprints } = get();
        set({ blueprints: blueprints.filter(b => b.id !== id) });
      },

      addStoreItem: (item) => {
        const { storeItems } = get();
        const nextId = storeItems.length > 0 ? Math.max(...storeItems.map(i => i.id)) + 1 : 1;
        set({ storeItems: [...storeItems, { ...item, id: nextId }] });
      },
      updateStoreItem: (item) => {
        const { storeItems } = get();
        set({ storeItems: storeItems.map(i => i.id === item.id ? item : i) });
      },
      deleteStoreItem: (id) => {
        const { storeItems } = get();
        set({ storeItems: storeItems.filter(i => i.id !== id) });
      },
    }),
    {
      name: 'system-leveling-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
