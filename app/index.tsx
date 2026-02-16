import CalculatorButton from "@/components/CalculatorButton";
import ThemeText from "@/components/ThemeText";
import { Colors } from "@/constants/Colors";
import { globalStyles } from "@/styles/global-style";
import { View } from "react-native";

const CalculatorApp = () => {
  return (
    <View style={globalStyles.calculatorContainer}>
      {/* Resultados */}
      <View style={{ paddingHorizontal: 30, marginBottom: 20 }}>
        <ThemeText variant="h1">{"Operación"}</ThemeText>
        <ThemeText variant="h2">{"Resultado"}</ThemeText>
      </View>

      {/* Filas de botones */}
      <View style={globalStyles.row}>
        <CalculatorButton
          label="C"
          blackText
          color={Colors.lightGray}
          onPress={() => console.log("")}
        />
        <CalculatorButton
          label="+/-"
          blackText
          color={Colors.lightGray}
          onPress={() => console.log()}
        />
        <CalculatorButton
          label="del"
          blackText
          color={Colors.lightGray}
          onPress={() => console.log()}
        />
        <CalculatorButton
          label="÷"
          color={Colors.orange}
          onPress={() => console.log()}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton label="7" onPress={() => {}} />
        <CalculatorButton label="8" onPress={() => {}} />
        <CalculatorButton label="9" onPress={() => {}} />
        <CalculatorButton
          label="X"
          color={Colors.orange}
          onPress={() => console.log()}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton label="4" onPress={() => {}} />
        <CalculatorButton label="5" onPress={() => {}} />
        <CalculatorButton label="6" onPress={() => {}} />
        <CalculatorButton
          label="-"
          color={Colors.orange}
          onPress={() => console.log()}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton label="1" onPress={() => {}} />
        <CalculatorButton label="2" onPress={() => {}} />
        <CalculatorButton label="3" onPress={() => {}} />
        <CalculatorButton
          label="+"
          color={Colors.orange}
          onPress={() => console.log()}
        />
      </View>

      <View style={globalStyles.row}>
        <CalculatorButton label="0" doubleSize onPress={() => {}} />
        <CalculatorButton label="." onPress={() => {}} />

        <CalculatorButton
          label="="
          color={Colors.orange}
          onPress={() => console.log()}
        />
      </View>
    </View>
  );
};

export default CalculatorApp;
