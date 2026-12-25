import { useState, type SubmitEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { components } from '../../api/types.gen';
import { apiFetch, ApiError } from '../../api/client';
import Input from '../components/Input';
import googleIcon from '../../assets/Icon.svg';
import eyeIcon from '../../assets/eye.svg';
import AuthLayout from './AuthLayout';
import * as z from 'zod';

const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, 'O nome é obrigatório')
      .max(100, 'Deve estar dentro do limite de tamanho'),
    email: z.string().trim().pipe(z.email('E-mail inválido')),
    password: z
      .string()
      .min(8, 'Deve ter pelo menos 8 caracteres')
      .max(72, 'Pode ter no máximo 72 caracteres'),
    confirmPassword: z
      .string()
      .min(8, 'Password inválida')
      .max(72, 'Deve estar dentro do limite de tamanho'),
  })
  .refine((object) => object.password === object.confirmPassword, {
    error: 'As passwords não coincidem',
    path: ['confirmPassword'],
  });

type FormErrors = {
  name?: string[];
  email?: string[];
  password?: string[];
  confirmPassword?: string[];
  form?: string[];
};

export default function Register() {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [hide1, setHide1] = useState<boolean>(true);
  const [hide2, setHide2] = useState<boolean>(true);
  const [error, setError] = useState<FormErrors>({});
  const [issubmitting, setSubmitting] = useState<boolean>(false);
  const navigate = useNavigate();

  async function handleRegister(e: SubmitEvent<HTMLFormElement>) {
    try {
      e.preventDefault();
      setError({});

      const rightFormat = registerSchema.safeParse({
        name,
        email,
        password,
        confirmPassword,
      });

      if (!rightFormat.success) {
        setError(z.flattenError(rightFormat.error).fieldErrors);
        return;
      }
      setSubmitting(true);

      const response = await apiFetch<components['schemas']['AuthResponse']>(
        '/auth/register',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: rightFormat.data.name,
            email: rightFormat.data.email,
            password: rightFormat.data.password,
          }),
        },
      );
      localStorage.setItem('token', response.accessToken);
      navigate('/onboarding');
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setError({ email: ['Já existe uma conta com este email'] });
      } else {
        console.log(error);
        setError({
          form: ['Não foi possível criar a conta. Tenta novamente.'],
        });
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout
      title="Junta-te a milhares de leitores apaixonados."
      description="Cria a tua conta gratuitamente e começa a construir a tua biblioteca pessoal hoje."
      aside={
        <ul className="mt-10 list-disc list-inside space-y-3 text-accent-soft">
          <li> Conta gratuita para sempre </li>
          <li> Sem anúncios, sem distrações</li>
          <li> Sincroniza em todos os teus dispositivos</li>
        </ul>
      }
      bottom={
        <p className="text-accent-soft">
          {' '}
          © 2026 Leituras · Todos os direitos reservados
        </p>
      }
    >
      <div className="w-full max-w-100">
        <div className="flex items-center justify-between">
          <h1 className="text-[26px] leading-tight font-bold tracking-tight">
            Criar conta
          </h1>
          <p className="text-[13px] text-primary-soft">Passo 1 de 2</p>
        </div>
        <p className="mt-1.5 text-sm leading-tight text-primary-soft">
          Bem-vindo(a)! Cria a tua conta para guardar e descobrir livros.
        </p>

        <div className="mt-7 flex gap-1.5">
          <div className="h-[3px] flex-1 rounded-full bg-accent-soft" />
          <div className="h-[3px] flex-1 rounded-full bg-accent-soft" />
        </div>

        <form className="mt-6 flex flex-col gap-4" onSubmit={handleRegister}>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="name"
              className="text-[13px] leading-tight font-semibold"
            >
              Nome
            </label>
            <Input
              id="name"
              type="text"
              defaultValue={name}
              onChange={(e) => {
                return setName(e.target.value);
              }}
            />
            {error.name && (
              <p className="text-xs text-red-700">{error.name[0]}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="email"
              className="text-[13px] leading-tight font-semibold"
            >
              Email
            </label>
            <Input
              id="email"
              type="text"
              defaultValue={email}
              onChange={(e) => {
                return setEmail(e.target.value);
              }}
            />
            {error.email && (
              <p className="text-xs text-red-700">{error.email[0]}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="password"
              className="text-[13px] leading-tight font-semibold"
            >
              Palavra-passe
            </label>
            <div className="relative">
              <Input
                id="password"
                className="pr-11"
                type={hide1 ? 'password' : 'text'}
                defaultValue={password}
                onChange={(e) => {
                  return setPassword(e.target.value);
                }}
              />
              <button
                type="button"
                aria-label={
                  hide1 ? 'Mostrar palavra-passe' : 'Esconder palavra-passe'
                }
                className="absolute inset-y-0 right-0 px-3.5"
                onClick={() => setHide1((p) => !p)}
              >
                <img src={eyeIcon} alt="" className="size-4.5" />
              </button>
            </div>
            {error.password && (
              <p className="text-xs text-red-700">{error.password[0]}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="confirmPassword"
              className="text-[13px] leading-tight font-semibold"
            >
              Confirmar palavra-passe
            </label>
            <div className="relative">
              <Input
                id="confirmPassword"
                className="pr-11"
                type={hide2 ? 'password' : 'text'}
                defaultValue={confirmPassword}
                onChange={(e) => {
                  return setConfirmPassword(e.target.value);
                }}
              />
              <button
                type="button"
                aria-label={
                  hide2 ? 'Mostrar palavra-passe' : 'Esconder palavra-passe'
                }
                className="absolute inset-y-0 right-0 px-3.5"
                onClick={() => setHide2((p) => !p)}
              >
                <img src={eyeIcon} alt="" className="size-4.5" />
              </button>
            </div>
            {error.confirmPassword && (
              <p className="text-xs text-red-700">{error.confirmPassword[0]}</p>
            )}
          </div>

          <label className="flex items-center gap-2 text-[13px] leading-tight">
            <input type="checkbox" className="size-4 accent-accent-soft" />
            <span>
              Aceito os <span className="underline">Termos</span> e a{' '}
              <span className="underline">Política de Privacidade</span>
            </span>
          </label>

          {error.form && (
            <p role="alert" className="text-sm text-red-700">
              {error.form[0]}
            </p>
          )}

          <button
            type="submit"
            disabled={issubmitting}
            className="mt-1 h-11 w-full rounded-xl bg-accent text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {issubmitting ? 'A criar conta...' : 'Continuar'}
          </button>
        </form>

        <div className="mt-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-accent-soft" />
          <p className="text-xs text-primary-soft">ou</p>
          <div className="h-px flex-1 bg-accent-soft" />
        </div>

        <button
          type="button"
          className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-accent-soft text-sm font-semibold"
        >
          <img src={googleIcon} alt="" className="size-4.5" />
          Continuar com Google
        </button>

        <div className="mt-5 flex justify-center gap-1 text-[13px] leading-tight">
          <p>Já tens conta?</p>
          <button
            type="button"
            className="font-bold underline"
            onClick={() => navigate('/login')}
          >
            Iniciar sessão
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}
