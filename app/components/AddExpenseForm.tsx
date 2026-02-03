'use client';

import { useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface AddExpenseFormProps {
  userId: number;
  onExpenseAdded: () => void;
}

interface Person {
  peopleId: number;
  peopleName: string;
}

interface Category {
  categoryId: number;
  categoryName: string;
}

const formSchema = z.object({
  expenseDetail: z.string().optional(),
  amount: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: 'Amount must be a valid positive number',
  }),
  description: z.string().optional(),
  categoryId: z.string().optional(),
  peopleId: z.string(),
  projectId: z.string().optional(),
  expenseDate: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

export default function AddExpenseForm({ userId, onExpenseAdded }: AddExpenseFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [people, setPeople] = useState<Person[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [defaultPeopleId, setDefaultPeopleId] = useState<string>('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch people for this user
        const peopleRes = await fetch(`/api/peoples?userId=${userId}`);
        if (peopleRes.ok) {
          const peopleData = await peopleRes.json();
          setPeople(peopleData);
          if (peopleData.length > 0) {
            setDefaultPeopleId(peopleData[0].peopleId.toString());
          }
        }

        // If no people exist, create a default "Self" person
        if (people.length === 0) {
          const createRes = await fetch('/api/peoples', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              peopleName: 'Self',
              email: `self-${userId}@expense.local`,
              password: 'not-used',
              mobileNo: '0000000000',
              userId: userId,
            }),
          });
          if (createRes.ok) {
            const newPerson = await createRes.json();
            setPeople([newPerson]);
            setDefaultPeopleId(newPerson.peopleId.toString());
          }
        }

        // Fetch categories
        const catRes = await fetch(`/api/categories?userId=${userId}`);
        if (catRes.ok) {
          const catData = await catRes.json();
          setCategories(catData);
        }
      } catch (err) {
        console.error('Failed to fetch form data:', err);
      }
    };
    fetchData();
  }, [userId]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      expenseDetail: '',
      amount: '',
      description: '',
      categoryId: '',
      peopleId: defaultPeopleId,
      projectId: '',
      expenseDate: new Date().toISOString().split('T')[0],
    },
  });

  // Update default peopleId when it's loaded
  useEffect(() => {
    if (defaultPeopleId) {
      form.setValue('peopleId', defaultPeopleId);
    }
  }, [defaultPeopleId, form]);

  async function onSubmit(values: FormValues) {
    try {
      setLoading(true);
      setError('');
      setSuccess('');

      const payload = {
        ...values,
        amount: parseFloat(values.amount),
        categoryId: values.categoryId && values.categoryId !== '' ? parseInt(values.categoryId) : null,
        peopleId: parseInt(values.peopleId),
        projectId: values.projectId ? parseInt(values.projectId) : null,
        userId: userId,
        expenseDate: new Date(values.expenseDate).toISOString(),
      };

      const response = await fetch('/api/expenses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to add expense');
      }

      setSuccess('Expense added successfully!');
      form.reset({
        expenseDetail: '',
        amount: '',
        description: '',
        categoryId: '',
        peopleId: defaultPeopleId,
        projectId: '',
        expenseDate: new Date().toISOString().split('T')[0],
      });
      onExpenseAdded();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error adding expense');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      {error && (
        <Alert variant="destructive" className="border-red-500 bg-red-50">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-red-800">{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="border-green-500 bg-green-50">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">{success}</AlertDescription>
        </Alert>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Date and Amount Row */}
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="expenseDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-200">Date</FormLabel>
                  <FormControl>
                    <Input
                      type="date"
                      {...field}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-200">Amount *</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="0.00"
                      step="0.01"
                      {...field}
                      className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Expense Detail */}
          <FormField
            control={form.control}
            name="expenseDetail"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-200">Expense Detail</FormLabel>
                <FormControl>
                  <Input
                    placeholder="What did you spend on?"
                    {...field}
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Category and People Row */}
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="categoryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-200">Category</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value || ''}>
                    <FormControl>
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-slate-700 border-slate-600">
                      <SelectItem value="">None</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat.categoryId} value={cat.categoryId.toString()}>
                          {cat.categoryName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="peopleId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-200">Person</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value || defaultPeopleId}>
                    <FormControl>
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue placeholder="Select person" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-slate-700 border-slate-600">
                      {people.map((person) => (
                        <SelectItem key={person.peopleId} value={person.peopleId.toString()}>
                          {person.peopleName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Description */}
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-200">Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Add notes about this expense..."
                    {...field}
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 resize-none"
                    rows={3}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {loading ? 'Adding Expense...' : 'Add Expense'}
          </Button>
        </form>
      </Form>
    </div>
  );
}
