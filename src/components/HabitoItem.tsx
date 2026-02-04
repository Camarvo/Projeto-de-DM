import { Text, View, Pressable } from "react-native";
import { Habito } from "@/src/domain/habito";
import { cn } from "@/lib/utils";

interface HabitoItemProps {
  habito: Habito;
  onPress: () => void;
}

export function HabitoItem({ habito, onPress }: HabitoItemProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View className="bg-surface rounded-xl p-4 mb-3 border border-border">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-lg font-semibold text-foreground flex-1">
            {habito.nome}
          </Text>
          <View
            className={cn(
              "px-3 py-1 rounded-full",
              habito.ativo ? "bg-success/20" : "bg-muted/20"
            )}
          >
            <Text
              className={cn(
                "text-xs font-medium",
                habito.ativo ? "text-success" : "text-muted"
              )}
            >
              {habito.ativo ? "Ativo" : "Inativo"}
            </Text>
          </View>
        </View>
        <View className="flex-row items-center gap-4">
          <View className="flex-row items-center gap-1">
            <Text className="text-sm text-muted">Frequência:</Text>
            <Text className="text-sm font-medium text-foreground">
              {habito.frequenciaSemanal}x/semana
            </Text>
          </View>
          <View className="flex-row items-center gap-1">
            <Text className="text-sm text-muted">Meta:</Text>
            <Text className="text-sm font-medium text-foreground">
              {habito.meta}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
