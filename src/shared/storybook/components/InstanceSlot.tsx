import { type SxProps, styled, type Theme } from '@mui/material/styles';

const StyledInstanceSlot = styled('div')(() => ({
  border: `1px dashed #9747FF`,
  width: '100%',
  height: '100%',
  color: '#9747FF',
  fontSize: '0.75rem',
  lineHeight: '166%',
  letterSpacing: '0.4px',
  padding: '4px 24px',
  borderRadius: '6px',
  textAlign: 'center',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const InstanceSlot = (props: { sx?: SxProps<Theme> }) => {
  return <StyledInstanceSlot {...props}>Instance Slot</StyledInstanceSlot>;
};

export default InstanceSlot;
