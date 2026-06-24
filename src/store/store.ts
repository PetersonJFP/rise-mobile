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
  type: string;
}

export interface Quest {
  id: number;
  title: string;
  category: string;
  xp: number;
  coins: number;
  time: string;
  completed: boolean;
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
  category: string;
  acquired: boolean;
}

export interface Bot {
  id: number;
  name: string;
  rank: string;
  status: string;
  desc: string;
  requiredPerks: number[];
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
  blueprints: Bot[];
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

  addBlueprint: (blueprint: Omit<Bot, 'id'>) => void;
  updateBlueprint: (blueprint: Bot) => void;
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
        backend: { name: 'Engenharia Backend', level: 34, xp: 1, type: 'dev' },
        mobile: { name: 'Engenharia Mobile', level: 20, xp: 10, type: 'dev' },
        nutrition: { name: 'Nutrição & Dieta', level: 45, xp: 80, type: 'health' },
        fitness: { name: 'Condicionamento Físico', level: 18, xp: 50, type: 'health' },
        negotiation: { name: 'Negociação', level: 12, xp: 20, type: 'business' },
      },
      quests: [
        { id: 1, title: 'Bater 120g de Proteína', category: 'Nutrição', xp: 20, coins: 10, time: 'Diário', completed: false, type: 'daily', skill: 'nutrition', penalty: true, energyType: 'physical', energyCost: 5 },
        { id: 2, title: 'Beber 3L de Água', category: 'Saúde', xp: 10, coins: 5, time: 'Diário', completed: false, type: 'daily', skill: 'fitness' },
        { id: 3, title: 'Levantar 05:00', category: 'Disciplina', xp: 50, coins: 30, time: 'Único', completed: false, type: 'bonus', skill: 'fitness', energyType: 'mental', energyCost: 15 },
        { id: 4, title: 'Pegar 15min de Sol', category: 'Saúde', xp: 30, coins: 15, time: 'Único', completed: false, type: 'bonus', skill: 'fitness' },
        { id: 5, title: 'Desenvolver rotas da API (Go)', category: 'Backend', xp: 150, coins: 100, time: '2h', completed: false, type: 'levelup', skill: 'backend', energyType: 'mental', energyCost: 40 },
        { id: 6, title: 'Treino de Força', category: 'Saúde', xp: 80, coins: 50, time: '1h', completed: false, type: 'daily', skill: 'fitness', energyType: 'physical', energyCost: 30 },
      ],
      perks: [
        { id: 1, name: 'Lógica Concorrente (Goroutines)', category: 'Engenharia', acquired: true },
        { id: 2, name: 'O Mensageiro (APIs WhatsApp/Telegram)', category: 'Infra', acquired: true },
        { id: 3, name: 'Sentinela de Dados (Web Scraping Avançado)', category: 'Engenharia', acquired: false },
        { id: 4, name: 'Língua Franca (Entrevista em Inglês)', category: 'Empreendedorismo', acquired: false },
      ],
      bots: [
        { id: 101, name: 'Bot Headhunter', rank: 'B', status: 'Ativo', desc: 'Monitorando vagas remotas na AWS.', requiredPerks: [2, 3] },
        { id: 102, name: 'Bot Gerador UI', rank: 'C', status: 'Ativo', desc: 'Template React Native pronto no VS Code.', requiredPerks: [] },
      ],
      blueprints: [
        { id: 201, name: 'Bot Analista Financeiro', rank: 'A', status: 'Locked', desc: 'Construir robô que faz web scraping da bolsa e notifica no Telegram.', requiredPerks: [2, 3] },
        { id: 202, name: 'Bot Rastreador de Oportunidades', rank: 'B', status: 'Locked', desc: 'Criar robô concorrente para monitorar dezenas de sites de freela.', requiredPerks: [1] },
      ],
      storeItems: [
        { id: 1, title: '1 Hora de Ócio', description: 'Tempo livre sem culpa.', cost: 50 },
        { id: 2, title: 'Jogar Videogame', description: '1 hora de gameplay em qualquer jogo.', cost: 80 },
        { id: 3, title: 'Comprar Jogo Novo', description: 'Permissão para adquirir um game que você queria.', cost: 500 },
        { id: 4, title: 'Refeição Livre', description: 'Pode furar a dieta em uma refeição sem culpa.', cost: 200 },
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
        const updatedBots = [...bots, { ...blueprint, status: 'Ativo' }];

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
          if ((q.type === 'daily' || q.type === 'bonus') && !q.completed && q.penalty) {
            penaltyXp += q.xp * 2;
          }
          if (q.type === 'daily' || q.type === 'bonus') {
            return { ...q, completed: false };
          }
          return q;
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

      addBlueprint: (blueprint) => {
        const { blueprints } = get();
        const nextId = blueprints.length > 0 ? Math.max(...blueprints.map(b => b.id)) + 1 : 1;
        set({ blueprints: [...blueprints, { ...blueprint, id: nextId }] });
      },
      updateBlueprint: (blueprint) => {
        const { blueprints } = get();
        set({ blueprints: blueprints.map(b => b.id === blueprint.id ? blueprint : b) });
      },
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
