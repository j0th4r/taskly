import { Text, View, StyleSheet } from 'react-native';

export default function CounterScreen() {
	return (
		<View style={styles.container}>
			<Text style={styles.text}>Counter</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
	},
	text: {
		fontSize: 24,
		fontWeight: '600',
	},
});
