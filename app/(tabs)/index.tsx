import { useEffect, useState } from "react";
import { Text, View, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { HabitoItem } from "@/src/components/HabitoItem";
import { useHabitosStore } from "@/src/store/habitosStore";

export default function ListaHabitosScreen() {
  const router = useRouter();
  const { habitos, isLoading, loadHabitos } = useHabitosStore();
  const [simularErro, setSimularErro] = useState(false);

  useEffect(() => {
    loadHabitos();
  }, []);

  const handleSimularErro = () => {
    setSimularErro(!simularErro);
  };

  const handleAdicionarHabito = () => {
    router.push("/habito/novo");
  };

  const handleVerDetalhe = (id: string) => {
    router.push(`/habito/${id}`);
  };

  if (isLoading) {
    return (
      <ScreenContainer className="items-center justify-center">
        <ActivityIndicator size="large" color="#0a7ea4" />
        <Text className="mt-4 text-muted">Carregando hábitos...</Text>
      </ScreenContainer>
    );
  }

  if (simularErro) {
    return (
      <ScreenContainer className="p-6">
        <View className="flex-1 items-center justify-center">
          <View className="bg-error/10 rounded-2xl p-6 border border-error/30">
            <Text className="text-lg font-semibold text-error mb-2 text-center">
              Erro ao carregar hábitos
            </Text>
            <Text className="text-sm text-muted text-center mb-4">
              Ocorreu um erro ao tentar carregar os hábitos. Tente novamente.
            </Text>
            <TouchableOpacity
              onPress={handleSimularErro}
              className="bg-error px-6 py-3 rounded-full"
              activeOpacity={0.8}
            >
              <Text className="text-white font-semibold text-center">
                Tentar Novamente
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="p-6">
      <View className="flex-1">
        <View className="mb-6">
          <Text className="text-3xl font-bold text-foreground mb-2">
            Meus Hábitos
          </Text>
          <Text className="text-base text-muted">
            Gerencie seus hábitos semanais
          </Text>
        </View>

        {habitos.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <View className="bg-surface rounded-2xl p-8 border border-border max-w-sm">
              <Text className="text-lg font-semibold text-foreground mb-2 text-center">
                Nenhum hábito cadastrado
              </Text>
              <Text className="text-sm text-muted text-center mb-4">
                Comece adicionando seu primeiro hábito para começar a acompanhar seu progresso.
              </Text>
            </View>
          </View>
        ) : (
          <FlatList
            data={habitos}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <HabitoItem habito={item} onPress={() => handleVerDetalhe(item.id)} />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}

        <View className="mt-4 gap-3">
          <TouchableOpacity
            onPress={handleAdicionarHabito}
            className="bg-primary px-6 py-4 rounded-full"
            activeOpacity={0.8}
          >
            <Text className="text-white font-semibold text-center text-base">
              Adicionar Hábito
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleSimularErro}
            className="bg-surface px-6 py-3 rounded-full border border-border"
            activeOpacity={0.8}
          >
            <Text className="text-muted font-medium text-center text-sm">
              Simular Erro
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenContainer>
  );
}
