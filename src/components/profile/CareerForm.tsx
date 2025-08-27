'use client';

import {
  Box,
  VStack,
  HStack,
  FormControl,
  FormLabel,
  Input,
  Select,
  Button,
  Text,
  Alert,
  AlertIcon,
  Textarea,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Wrap,
  WrapItem,
  Tag,
  TagLabel,
  TagCloseButton,
  IconButton,
} from '@chakra-ui/react';
import { IoAdd } from 'react-icons/io5';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useState } from 'react';
import { Career } from '@/types';
import { SECTORS } from '@/constants';

const schema = yup.object({
  sector: yup
    .string()
    .required('Sektör seçimi gereklidir'),
  currentPosition: yup
    .string()
    .required('Mevcut pozisyon gereklidir')
    .min(2, 'Pozisyon en az 2 karakter olmalıdır'),
  experience: yup
    .number()
    .required('Deneyim yılı gereklidir')
    .min(0, 'Deneyim 0 yıldan az olamaz')
    .max(50, 'Deneyim 50 yıldan fazla olamaz'),
  company: yup
    .string()
    .min(2, 'Şirket adı en az 2 karakter olmalıdır')
    .optional(),
  goals: yup
    .array()
    .of(yup.string().required())
    .min(1, 'En az bir kariyer hedefi eklemelisiniz')
    .max(5, 'En fazla 5 kariyer hedefi ekleyebilirsiniz'),
});

type CareerFormData = yup.InferType<typeof schema>;

interface CareerFormProps {
  initialData?: Career;
  onSubmit: (data: CareerFormData) => Promise<void>;
  onNext: () => void;
  onBack: () => void;
  isLoading?: boolean;
}

export const CareerForm: React.FC<CareerFormProps> = ({
  initialData,
  onSubmit,
  onNext,
  onBack,
  isLoading = false,
}) => {
  const [newGoal, setNewGoal] = useState('');

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setError,
    setValue,
    watch,
  } = useForm<CareerFormData>({
    resolver: yupResolver(schema),
    defaultValues: initialData || {
      sector: '',
      currentPosition: '',
      experience: 0,
      company: '',
      goals: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'goals',
  });

  const goals = watch('goals');

  const handleAddGoal = () => {
    if (newGoal.trim() && goals.length < 5) {
      append(newGoal.trim());
      setNewGoal('');
    }
  };

  const handleFormSubmit = async (data: CareerFormData) => {
    try {
      await onSubmit(data);
      onNext();
    } catch (error: any) {
      setError('root', {
        type: 'manual',
        message: error.message || 'Bir hata oluştu',
      });
    }
  };

  return (
    <Box w="100%" maxW="600px" mx="auto">
      <VStack spacing={6}>
        <Box textAlign="center">
          <Text fontSize="2xl" fontWeight="bold" color="brand.500" mb={2}>
            Kariyer Bilgileri
          </Text>
          <Text color="neutral.600">
            Mevcut kariyer durumunuz ve hedeflerinizi paylaşın
          </Text>
        </Box>

        {errors.root && (
          <Alert status="error" borderRadius="lg">
            <AlertIcon />
            {errors.root.message}
          </Alert>
        )}

        <Box as="form" onSubmit={handleSubmit(handleFormSubmit)} w="100%">
          <VStack spacing={6}>
            <FormControl isInvalid={!!errors.sector}>
              <FormLabel>Sektör</FormLabel>
              <Select
                placeholder="Sektörünüzü seçin"
                {...register('sector')}
              >
                {SECTORS.map((sector) => (
                  <option key={sector.value} value={sector.value}>
                    {sector.label}
                  </option>
                ))}
              </Select>
              {errors.sector && (
                <Text color="red.500" fontSize="sm" mt={1}>
                  {errors.sector.message}
                </Text>
              )}
            </FormControl>

            <FormControl isInvalid={!!errors.currentPosition}>
              <FormLabel>Mevcut Pozisyon</FormLabel>
              <Input
                placeholder="Örn: Senior Yazılım Geliştirici"
                {...register('currentPosition')}
              />
              {errors.currentPosition && (
                <Text color="red.500" fontSize="sm" mt={1}>
                  {errors.currentPosition.message}
                </Text>
              )}
            </FormControl>

            <HStack spacing={4} w="100%" align="start">
              <FormControl isInvalid={!!errors.experience} flex="1">
                <FormLabel>Deneyim (Yıl)</FormLabel>
                <Controller
                  name="experience"
                  control={control}
                  render={({ field: { onChange, value } }) => (
                    <NumberInput
                      value={value}
                      onChange={(_, valueAsNumber) => onChange(valueAsNumber)}
                      min={0}
                      max={50}
                    >
                      <NumberInputField placeholder="0" />
                      <NumberInputStepper>
                        <NumberIncrementStepper />
                        <NumberDecrementStepper />
                      </NumberInputStepper>
                    </NumberInput>
                  )}
                />
                {errors.experience && (
                  <Text color="red.500" fontSize="sm" mt={1}>
                    {errors.experience.message}
                  </Text>
                )}
              </FormControl>

              <FormControl isInvalid={!!errors.company} flex="2">
                <FormLabel>Şirket <Text as="span" color="neutral.500" fontSize="sm">(isteğe bağlı)</Text></FormLabel>
                <Input
                  placeholder="Örn: ABC Teknoloji A.Ş."
                  {...register('company')}
                />
                {errors.company && (
                  <Text color="red.500" fontSize="sm" mt={1}>
                    {errors.company.message}
                  </Text>
                )}
              </FormControl>
            </HStack>

            <FormControl isInvalid={!!errors.goals}>
              <FormLabel>Kariyer Hedefleri</FormLabel>
              
              {/* Add new goal */}
              <HStack spacing={2} mb={4}>
                <Input
                  flex="1"
                  placeholder="Yeni bir kariyer hedefi ekleyin"
                  value={newGoal}
                  onChange={(e) => setNewGoal(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddGoal();
                    }
                  }}
                />
                <IconButton
                  aria-label="Hedef ekle"
                  icon={<IoAdd />}
                  onClick={handleAddGoal}
                  isDisabled={!newGoal.trim() || goals.length >= 5}
                />
              </HStack>

              {/* Display goals */}
              {fields.length > 0 && (
                <Wrap spacing={2} mb={2}>
                  {fields.map((field, index) => (
                    <WrapItem key={field.id}>
                      <Tag size="lg" colorScheme="brand" variant="subtle">
                        <TagLabel>{field.value}</TagLabel>
                        <TagCloseButton onClick={() => remove(index)} />
                      </Tag>
                    </WrapItem>
                  ))}
                </Wrap>
              )}

              {errors.goals && (
                <Text color="red.500" fontSize="sm" mt={1}>
                  {errors.goals.message}
                </Text>
              )}
              
              <Text fontSize="xs" color="neutral.500" mt={1}>
                Kariyer hedeflerinizi ekleyin (en fazla 5 adet). Bu hedefler mentor eşleştirmesi için kullanılacaktır.
              </Text>
            </FormControl>

            <HStack spacing={4} w="100%">
              <Button
                variant="outline"
                size="lg"
                flex="1"
                onClick={onBack}
              >
                Geri
              </Button>

              <Button
                type="submit"
                variant="solid"
                size="lg"
                flex="1"
                isLoading={isLoading}
                loadingText="Kaydediliyor..."
              >
                Kaydet ve Devam Et
              </Button>
            </HStack>
          </VStack>
        </Box>

        <Box textAlign="center">
          <Text fontSize="sm" color="neutral.500">
            Bu bilgiler size en uygun mentor önerilerini oluşturmak için kullanılacaktır
          </Text>
        </Box>
      </VStack>
    </Box>
  );
};