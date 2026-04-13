/**
 * Styles for ProfileScreen.
 * All colour values are sourced from the centralised Colors constants.
 */
import { StyleSheet } from 'react-native';
import { Colors } from '../../../core/constants/colors';
import { Spacing } from '../../../core/theme/spacing';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.BACKGROUND,
  },
  greeting: {
    fontSize: 16,
    color: Colors.TEXT_SECONDARY,
    paddingHorizontal: Spacing.MD,
    paddingTop: Spacing.MD,
    paddingBottom: Spacing.SM,
    fontStyle: 'italic',
  },
  listContent: {
    paddingHorizontal: Spacing.MD,
    paddingBottom: Spacing.LG,
  },
  loaderContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: 14,
    color: Colors.ERROR,
    textAlign: 'center',
    paddingHorizontal: Spacing.LG,
  },
});
