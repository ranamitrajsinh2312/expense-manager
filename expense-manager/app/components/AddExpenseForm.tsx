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
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

interface AddExpenseFormProps {
  onExpenseAdded: () => void;
}

interface Category {
  categoryId: number;
  categoryName: string;
}

interface People {
  peopleId: number;
  peopleName: string;
}

interface Project {
  projectId: number;
  projectName: string;
}

const formSchema = z.object({
  expenseDetail: z.string().optional(),
  amount: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: 'Amount must be a valid positive number',
  }),
  description: z.string().optional(),
  categoryId: z.string().optional(),
  peopleId: z.string().optional(),
  projectId: z.string().optional(),
  expenseDate: z.string(),
  userId: z.string(),
});

type FormValues = z.infer<typeof formSchema>;

export default function AddExpenseForm({ onExpenseAdded }: AddExpenseFormProps) {
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [categories, setCategories] = useState<Category[]>([]);
  const [peoples, setPeoples] = useState<People[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      expenseDetail: '',
      amount: '',
      description: '',
      categoryId: '0',
      peopleId: '',
      projectId: '0',
      expenseDate: new Date().toISOString().split('T')[0],
      userId: '',
    },
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        setInitialLoading(true);
        // 1. Fetch User/Person Seed
        const seedRes = await fetch('/api/users/seed');
        const seedData = seedRes.ok ? await seedRes.json() : null;

        if (seedData) {
          form.setValue('userId', seedData.userId.toString());
          form.setValue('peopleId', seedData.peopleId.toString());
        }

        // 2. Fetch Lists
        const [catRes, pplRes, projRes] = await Promise.all([
          fetch('/api/categories'),
          fetch('/api/peoples'),
          fetch('/api/projects')
        ]);

        if (catRes.ok) setCategories(await catRes.json());
        if (pplRes.ok) setPeoples(await pplRes.json());
        if (projRes.ok) setProjects(await projRes.json());

      } catch (err) {
        console.error('Failed to load initial data:', err);
        setError('Failed to load form data. Please refresh.');
      } finally {
        setInitialLoading(false);
      }
    };

    loadData();
  }, [form]);

  async function onSubmit(values: FormValues) {
    try {
      setLoading(true);
      setError('');
      setSuccess('');

      const payload = {
        ...values,
        amount: parseFloat(values.amount),
        categoryId: values.categoryId && values.categoryId !== '0' ? parseInt(values.categoryId) : null,
        peopleId: values.peopleId ? parseInt(values.peopleId) : null,
        projectId: values.projectId && values.projectId !== '0' ? parseInt(values.projectId) : null,
        userId: parseInt(values.userId),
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
        categoryId: '0',
        peopleId: values.peopleId, // Keep same person selected
        projectId: '0',
        expenseDate: new Date().toISOString().split('T')[0],
        userId: values.userId,
      });
      onExpenseAdded();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error adding expense');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (initialLoading) {
    return <div className="flex items-center justify-center p-6 text-slate-400"><Loader2 className="animate-spin mr-2" /> Loading form...</div>;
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
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-slate-700 border-slate-600">
                      <SelectItem value="0">None</SelectItem>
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
                  <FormLabel className="text-slate-200">Person *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                        <SelectValue placeholder="Select person" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-slate-700 border-slate-600">
                      {peoples.map((person) => (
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

          {/* Project Selection (Optional) */}
          <FormField
            control={form.control}
            name="projectId"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-200">Project (Optional)</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue placeholder="Select project" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    <SelectItem value="0">None</SelectItem>
                    {projects.map((proj) => (
                      <SelectItem key={proj.projectId} value={proj.projectId.toString()}>
                        {proj.projectName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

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
