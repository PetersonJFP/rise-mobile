import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Modal, Alert } from 'react-native';
import { ArrowLeft, Plus, Edit2, Trash2, X } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { COLORS, Fonts, SHADOWS } from '@/constants/theme';
import { useSystemStore } from '@/store/store';

type EntityType = 'quests' | 'skills' | 'perks' | 'blueprints' | 'storeItems';

export default function AdminScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<EntityType>('quests');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  
  // Store state and actions
  const state = useSystemStore();
  
  // Handlers
  const handleEdit = (item: any, key?: string) => {
    setEditingItem(key ? { ...item, _key: key } : { ...item });
    setIsModalVisible(true);
  };

  const handleAddNew = () => {
    setEditingItem(null); // null means new item
    setIsModalVisible(true);
  };

  const handleDelete = (idOrKey: number | string) => {
    Alert.alert('Excluir', 'Tem certeza que deseja excluir?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => {
        if (activeTab === 'quests') state.deleteQuest(idOrKey as number);
        if (activeTab === 'skills') state.deleteSkill(idOrKey as string);
        if (activeTab === 'perks') state.deletePerk(idOrKey as number);
        if (activeTab === 'blueprints') state.deleteBlueprint(idOrKey as number);
        if (activeTab === 'storeItems') state.deleteStoreItem(idOrKey as number);
      }}
    ]);
  };

  const handleSave = (formData: any) => {
    if (activeTab === 'quests') {
      if (editingItem) state.updateQuest(formData);
      else state.addQuest({ ...formData, completed: false });
    }
    if (activeTab === 'skills') {
      const key = formData._key || formData.name.toLowerCase().replace(/\s+/g, '');
      const skillData = { ...formData };
      delete skillData._key;
      if (editingItem) state.updateSkill(editingItem._key, skillData);
      else state.addSkill(key, { ...skillData, level: 1, xp: 0 });
    }
    if (activeTab === 'perks') {
      if (editingItem) state.updatePerk(formData);
      else state.addPerk({ ...formData, acquired: false });
    }
    if (activeTab === 'blueprints') {
      if (editingItem) state.updateBlueprint(formData);
      else state.addBlueprint(formData);
    }
    if (activeTab === 'storeItems') {
      if (editingItem) state.updateStoreItem(formData);
      else state.addStoreItem(formData);
    }
    setIsModalVisible(false);
  };

  const renderTabs = () => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsContainer}>
      {[
        { key: 'quests', label: 'Missões' },
        { key: 'skills', label: 'Skills' },
        { key: 'perks', label: 'Perks' },
        { key: 'blueprints', label: 'Projetos' },
        { key: 'storeItems', label: 'Loja' }
      ].map((tab) => (
        <TouchableOpacity
          key={tab.key}
          style={[styles.tab, activeTab === tab.key && styles.activeTab]}
          onPress={() => setActiveTab(tab.key as EntityType)}
        >
          <Text style={[styles.tabText, activeTab === tab.key && styles.activeTabText]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const renderList = () => {
    let items: any[] = [];
    if (activeTab === 'skills') {
      items = Object.keys(state.skills).map(k => ({ ...state.skills[k], _key: k }));
    } else {
      items = state[activeTab] as any[];
    }

    return (
      <ScrollView style={styles.listContainer}>
        {items.map((item, index) => {
          const id = activeTab === 'skills' ? item._key : item.id;
          const title = item.title || item.name;
          return (
            <View key={id || index} style={styles.listItem}>
              <View style={styles.listItemInfo}>
                <Text style={styles.listItemTitle}>{title}</Text>
                <Text style={styles.listItemSubtitle}>ID: {id}</Text>
              </View>
              <View style={styles.listItemActions}>
                <TouchableOpacity onPress={() => handleEdit(item, activeTab === 'skills' ? item._key : undefined)} style={styles.actionBtn}>
                  <Edit2 color={COLORS.info} size={18} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(id)} style={styles.actionBtn}>
                  <Trash2 color={COLORS.danger} size={18} />
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft color={COLORS.textPrimary} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Forja de Entidades</Text>
        <TouchableOpacity onPress={handleAddNew} style={styles.addBtn}>
          <Plus color={COLORS.primary} size={24} />
        </TouchableOpacity>
      </View>

      <View style={{ height: 60 }}>
        {renderTabs()}
      </View>

      {renderList()}

      {isModalVisible && (
        <EntityModal 
          entityType={activeTab} 
          initialData={editingItem} 
          onClose={() => setIsModalVisible(false)} 
          onSave={handleSave} 
          state={state}
        />
      )}
    </View>
  );
}

// Simple dynamic form modal
const EntityModal = ({ entityType, initialData, onClose, onSave, state }: any) => {
  const [formData, setFormData] = useState(initialData || {});

  const handleChange = (key: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [key]: value }));
  };

  const renderField = (key: string, label: string, keyboardType: any = 'default') => (
    <View style={styles.fieldContainer} key={key}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={styles.input}
        value={String(formData[key] === undefined || formData[key] === null ? '' : formData[key])}
        onChangeText={(text) => {
          let val: any = text;
          if (keyboardType === 'numeric') {
            val = parseInt(text) || 0;
          }
          handleChange(key, val);
        }}
        keyboardType={keyboardType}
        placeholder={label}
        placeholderTextColor={COLORS.textMuted}
      />
    </View>
  );

  const renderSelectField = (key: string, label: string, options: { label: string, value: any }[]) => (
    <View style={styles.fieldContainer} key={key}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsContainer}>
        {options.map((opt, idx) => (
          <TouchableOpacity
            key={idx}
            style={[
              styles.optionChip,
              formData[key] === opt.value && styles.optionChipActive
            ]}
            onPress={() => handleChange(key, opt.value)}
          >
            <Text style={[
              styles.optionChipText,
              formData[key] === opt.value && styles.optionChipTextActive
            ]}>{opt.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderFormFields = () => {
    switch (entityType) {
      case 'quests':
        const skillOptions = Object.keys(state.skills).map(k => ({ label: state.skills[k].name, value: k }));
        skillOptions.unshift({ label: 'Nenhuma', value: undefined as any });
        return (
          <>
            {renderField('title', 'Título')}
            {renderField('category', 'Categoria')}
            {renderField('xp', 'XP (Recompensa)', 'numeric')}
            {renderField('coins', 'Coins (Recompensa)', 'numeric')}
            {renderField('time', 'Tempo (ex: Diário, 2h)')}
            {renderSelectField('type', 'Tipo', [
              { label: 'Diária', value: 'daily' },
              { label: 'Bônus', value: 'bonus' },
              { label: 'Level Up', value: 'levelup' }
            ])}
            {renderSelectField('skill', 'Skill Associada', skillOptions)}
            {renderSelectField('penalty', 'Possui Penalidade?', [
              { label: 'Não', value: false },
              { label: 'Sim', value: true }
            ])}
            {renderSelectField('energyType', 'Tipo de Energia', [
              { label: 'Nenhum', value: undefined as any },
              { label: 'Mental', value: 'mental' },
              { label: 'Física', value: 'physical' }
            ])}
            {(formData.energyType === 'mental' || formData.energyType === 'physical') && renderField('energyCost', 'Custo de Energia', 'numeric')}
          </>
        );
      case 'skills':
        return (
          <>
            {renderField('_key', 'ID da Skill (ex: backend)')}
            {renderField('name', 'Nome (ex: Engenharia Backend)')}
            {renderSelectField('type', 'Tipo', [
              { label: 'Dev', value: 'dev' },
              { label: 'Health', value: 'health' },
              { label: 'Business', value: 'business' }
            ])}
          </>
        );
      case 'perks':
        return (
          <>
            {renderField('name', 'Nome do Perk')}
            {renderField('category', 'Categoria')}
          </>
        );
      case 'blueprints':
        return (
          <>
            {renderField('name', 'Nome do Blueprint')}
            {renderField('desc', 'Descrição')}
            {renderSelectField('rank', 'Rank', [
              { label: 'S', value: 'S' },
              { label: 'A', value: 'A' },
              { label: 'B', value: 'B' },
              { label: 'C', value: 'C' }
            ])}
            {renderSelectField('status', 'Status', [
              { label: 'Ativo', value: 'Ativo' },
              { label: 'Locked', value: 'Locked' }
            ])}
          </>
        );
      case 'storeItems':
        return (
          <>
            {renderField('title', 'Título do Item')}
            {renderField('description', 'Descrição')}
            {renderField('cost', 'Custo (em Coins)', 'numeric')}
          </>
        );
    }
  };

  return (
    <Modal visible transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{initialData ? 'Editar' : 'Adicionar'} Item</Text>
            <TouchableOpacity onPress={onClose}>
              <X color={COLORS.textPrimary} size={24} />
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.formContainer}>
            {renderFormFields()}
          </ScrollView>
          <TouchableOpacity style={styles.saveBtn} onPress={() => onSave(formData)}>
            <Text style={styles.saveBtnText}>Salvar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    paddingTop: 50,
    backgroundColor: COLORS.surfaceLight,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backBtn: {
    padding: 8,
  },
  headerTitle: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  addBtn: {
    padding: 8,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    marginRight: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeTab: {
    backgroundColor: COLORS.primaryDark,
    borderColor: COLORS.primary,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.sans,
    fontWeight: 'bold',
  },
  activeTabText: {
    color: COLORS.primary,
  },
  listContainer: {
    flex: 1,
    padding: 20,
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  listItemInfo: {
    flex: 1,
  },
  listItemTitle: {
    color: COLORS.textTitle,
    fontFamily: Fonts.sans,
    fontSize: 16,
    fontWeight: 'bold',
  },
  listItemSubtitle: {
    color: COLORS.textMuted,
    fontFamily: Fonts.mono,
    fontSize: 12,
    marginTop: 4,
  },
  listItemActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionBtn: {
    padding: 8,
    backgroundColor: COLORS.surfaceHover,
    borderRadius: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '85%',
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontSize: 18,
    fontWeight: 'bold',
  },
  formContainer: {
    marginBottom: 20,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  fieldLabel: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.sans,
    marginBottom: 8,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: COLORS.surfaceHover,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    borderRadius: 8,
    padding: 12,
    color: COLORS.textPrimary,
    fontFamily: Fonts.sans,
  },
  saveBtn: {
    backgroundColor: COLORS.primaryDarker,
    borderColor: COLORS.primaryDark,
    borderWidth: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveBtnText: {
    color: COLORS.primary,
    fontFamily: Fonts.sans,
    fontWeight: 'bold',
    fontSize: 16,
  },
  optionsContainer: {
    flexDirection: 'row',
  },
  optionChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: COLORS.surfaceHover,
    marginRight: 8,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  optionChipActive: {
    backgroundColor: COLORS.primaryDark,
    borderColor: COLORS.primary,
  },
  optionChipText: {
    color: COLORS.textSecondary,
    fontFamily: Fonts.sans,
    fontSize: 14,
  },
  optionChipTextActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
});
