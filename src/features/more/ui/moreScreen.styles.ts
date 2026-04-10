/**
 * Styles for MoreScreen.
 * All colour values are sourced from the centralised Colors constants.
 */
import { StyleSheet } from 'react-native';
import { Colors } from '../../../core/constants/colors';
import { Spacing } from '../../../core/theme/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.BACKGROUND,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.MD,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.TEXT_PRIMARY,
    marginBottom: Spacing.LG,
  },
  button: {
    backgroundColor: Colors.PRIMARY,
    paddingVertical: Spacing.SM,
    paddingHorizontal: Spacing.XL,
    borderRadius: 8,
  },
  buttonText: {
    color: Colors.BUTTON_TEXT,
    fontSize: 16,
    fontWeight: '600',
  },
});
