import { KeyboardArrowLeft, KeyboardArrowRight } from '@mui/icons-material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import InfoIcon from '@mui/icons-material/Info';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import {
  Box,
  Button,
  type MobileStepperProps,
  MobileStepper as MuiMobileStepper,
  Step as MuiStep,
  type StepIconProps as MuiStepIconProps,
  StepLabel as MuiStepLabel,
  Stepper as MuiStepper,
  Typography,
} from '@mui/material';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { ComponentSetTable } from '@/shared/storybook/components/ComponentSetTable';
import InstanceSlot from '@/shared/storybook/components/InstanceSlot';
import { componentSet as mobileStepperComponentSet } from '@/shared/storybook/constants/mobileStepper';
import { createMuiParameters } from '@/shared/storybook/constants/mui';
import { type StepExtendedProps, componentSet as stepComponentSet } from '@/shared/storybook/constants/step';
import { componentSet as stepIconComponentSet } from '@/shared/storybook/constants/stepIcon';
import { type StepperExtendedProps, componentSet as stepperComponentSet } from '@/shared/storybook/constants/stepper';

// const theme = useTheme();

const meta: Meta<typeof MuiStepper> = {
  title: 'MUI/Stepper',
  component: MuiStepper,
  parameters: {
    ...createMuiParameters('stepper'),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;
type MobileStepperStory = StoryObj<Meta<MobileStepperProps>>;

const StepIconWrapper = (props: React.ComponentProps<typeof MuiStep>) => (
  <MuiStepper>
    <MuiStep active={props.active} completed={props.completed}>
      <MuiStepLabel />
    </MuiStep>
  </MuiStepper>
);

const StepIconTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={stepIconComponentSet} RenderComponent={StepIconWrapper} args={args} />
);

export const StepIcon: Story = {
  render: StepIconTemplate,
};

/**
 * 公式ドキュメントのサンプルコード
 * @see https://mui.com/material-ui/react-stepper/#CustomizedSteppers.tsx
 * ※サンプルコードにあるStepIconComponent（StepLabelのprops）はDeprecatedになったため、slotを使用
 * errorアイコンはSteplabelのprops（error）を使用
 * warning, info ,successはカスタムアイコン,labelとoptionalの文字色は一旦typographyのcolorを使用
 * Labelの表示位置はalternativeLabel：true（アイコンの下中央）、false（アイコンの右）を使用
 * StepExtendedPropsにStepperPropsが含まれる
 */

const StepWrapper: React.FC<StepExtendedProps> = (props) => {
  const { optional, icon, ...stepperProps } = props;
  const getStepIcon = () => {
    switch (icon) {
      case 'warning': {
        const WarningIcon = (stepIconProps: MuiStepIconProps) => (
          <WarningAmberIcon color={stepIconProps.active ? 'warning' : 'disabled'} />
        );
        return WarningIcon;
      }
      case 'success': {
        const SuccessIcon = (stepIconProps: MuiStepIconProps) => (
          <CheckCircleIcon color={stepIconProps.active ? 'success' : 'disabled'} />
        );
        return SuccessIcon;
      }
      case 'info': {
        const stepIcon = (stepIconProps: MuiStepIconProps) => (
          <InfoIcon color={stepIconProps.active ? 'info' : 'disabled'} />
        );
        return stepIcon;
      }
      default:
        return undefined;
    }
  };

  const StepIconComponent = getStepIcon();

  const getLabelColor = () => {
    switch (icon) {
      case 'warning':
        return 'warning';
      case 'success':
        return 'success';
      case 'info':
        return 'info';
      case 'error':
        return 'error';
      default:
        return undefined;
    }
  };

  return (
    <MuiStepper {...stepperProps} sx={{ minWidth: 92 }}>
      <MuiStep completed={icon === 'completed'} active={icon === 'inactive' ? false : true}>
        <MuiStepLabel
          error={icon === 'error'}
          optional={
            optional ? (
              <Typography variant='caption' color={getLabelColor()}>
                Optional
              </Typography>
            ) : undefined
          }
          slots={{
            stepIcon: StepIconComponent,
          }}
        >
          <Typography color={getLabelColor()}>Step Title</Typography>
        </MuiStepLabel>
      </MuiStep>
    </MuiStepper>
  );
};

const StepTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={stepComponentSet} RenderComponent={StepWrapper} args={args} />
);

export const Step: Story = {
  render: StepTemplate,
};

/**
 * 公式ドキュメントのサンプルコード
 * @see https://mui.com/material-ui/react-stepper/#TextMobileStepper.tsx
 * @see https://mui.com/material-ui/react-stepper/#DotsMobileStepper.tsx
 * @see https://mui.com/material-ui/react-stepper/#ProgressMobileStepper.tsx
 * 進捗の表示はvariant：'dots'| 'progress'| 'text'を使用
 */

const MobileStepperWrapper = (props: React.ComponentProps<typeof MuiMobileStepper>) => {
  const [activeStep, setActiveStep] = useState(0);
  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  return (
    <MuiMobileStepper
      variant={props.variant}
      steps={props.steps}
      position='static'
      activeStep={activeStep}
      sx={{ minWidth: 400 }}
      nextButton={
        <Button size='small' onClick={handleNext} disabled={activeStep === props.steps - 1}>
          Next
          <KeyboardArrowRight />
        </Button>
      }
      backButton={
        <Button size='small' onClick={handleBack} disabled={activeStep === 0}>
          <KeyboardArrowLeft />
          Back
        </Button>
      }
    />
  );
};

const MobileStepperTemplate: MobileStepperStory['render'] = (args) => (
  <ComponentSetTable componentSet={mobileStepperComponentSet} RenderComponent={MobileStepperWrapper} args={args} />
);

export const MobileStepper: MobileStepperStory = {
  args: { steps: 5 },
  render: MobileStepperTemplate,
};

/**
 * 公式ドキュメントのサンプルコード
 * @see https://mui.com/material-ui/react-stepper/#HorizontalLinearStepper.tsx
 * connecterの長さは親要素より自動調整されるため、smallScreenは親要素のwidthで設定
 *アイコンの表示について
 *i < activeStep: completed（チェックアイコン）, i = activestep : active(数字), i > activeStep : inactive(数字) , activeStep= -1 : inactive
 */

const StepperWrapper: React.FC<StepperExtendedProps> = (props) => {
  const { optional, smallScreen, showInstanceSlot, ...stepperProps } = props;

  const steps = ['Step Title 1', 'Step Title 2', 'Step Title 3'];

  const outerBoxSx = stepperProps.orientation === 'horizontal' ? { width: '852px' } : { width: '124px' };

  const innerBoxSx =
    stepperProps.orientation === 'vertical' && smallScreen
      ? { display: 'none' }
      : stepperProps.orientation === 'horizontal' && smallScreen
        ? { maxWidth: '396px', mx: 'auto' }
        : { width: '100%' };

  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);
  const handleReset = () => setActiveStep(0);

  return (
    <Box sx={outerBoxSx}>
      <Box sx={innerBoxSx}>
        <MuiStepper {...stepperProps} activeStep={activeStep}>
          {steps.map((label, index) => (
            <MuiStep key={index}>
              <MuiStepLabel optional={optional ? <Typography variant='caption'>Optional</Typography> : undefined}>
                {label}
              </MuiStepLabel>
            </MuiStep>
          ))}
        </MuiStepper>
        {showInstanceSlot && (
          <Box sx={{ mt: 2 }}>
            {activeStep === steps.length ? (
              <>
                <Typography sx={{ mt: 2, mb: 1 }}>全てのステップが完了しました！</Typography>
                <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                  <Box sx={{ flex: '1 1 auto' }} />
                  <Button onClick={handleReset}>Reset</Button>
                </Box>
              </>
            ) : (
              <>
                <InstanceSlot />
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    pt: 2,
                    alignItems: 'flex-start',
                  }}
                >
                  <Button color='inherit' disabled={activeStep === 0} onClick={handleBack} sx={{ mr: 1 }}>
                    Back
                  </Button>
                  <Box />
                  <Button onClick={handleNext}>{activeStep === steps.length - 1 ? 'Finish' : 'Continue'}</Button>
                </Box>
              </>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
};

const DestopStepperTemplate: Story['render'] = (args) => (
  <StepperWrapper
    orientation='horizontal'
    alternativeLabel={false}
    optional={false}
    smallScreen={false}
    showInstanceSlot={true}
    activeStep={0}
    {...args}
  />
);

export const DestopStepper: Story = {
  render: DestopStepperTemplate,
};

const StepperTemplate: Story['render'] = (args) => (
  <ComponentSetTable componentSet={stepperComponentSet} RenderComponent={StepperWrapper} args={args} />
);

export const Stepper: Story = {
  args: { activeStep: 0 },
  render: StepperTemplate,
};
