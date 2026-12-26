import AuthLayout from './AuthLayout';
import Input from '../components/Input';
import eyeIcon from '../../assets/eye.svg';
import googleIcon from '../../assets/Icon.svg';
import { useState, type SubmitEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, ApiError } from '../../api/client';
import type { components } from '../../api/types.gen';
import * as z from 'zod';
interface FormError {
  email?: string[];
  password?: string[];
  form?: string[];
}

const loginSchema = z.object({
  email: z.string().trim().pipe(z.email('Email inválido')),
  password: z.string().min(1, 'Não deve estar vazia'),
});

export default function Login() {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<FormError>({});
  const [hide, setHide] = useState<boolean>(true);
  const [issubmitting, setIssubmitting] = useState<boolean>(false);
  const navigate = useNavigate();

  async function handleLogin(e: SubmitEvent<HTMLFormElement>) {
    try {
      e.preventDefault();
      setError({});

      const rightFormat = loginSchema.safeParse({
        email,
        password,
      });

      if (!rightFormat.success) {
        setError(z.flattenError(rightFormat.error).fieldErrors);
        return;
      }

      setIssubmitting(true);

      const response = await apiFetch<components['schemas']['AuthResponse']>(
        '/auth/login',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: rightFormat.data.email,
            password: rightFormat.data.password,
          }),
        },
      );
      localStorage.setItem('token', response.accessToken);
      navigate('/swipe');
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        setError({ form: ['E-mail ou palavra-passe incorretos'] });
      } else {
        console.log(e);
        setError({
          form: ['Não foi possível efetuar login. Tenta novamente.'],
        });
      }
    } finally {
      setIssubmitting(false);
    }
  }

  return (
    <AuthLayout
      title=" A tua biblioteca pessoal, sempre contigo."
      description="Guarda livros, acompanha as tuas leituras e descobre os próximos títulos a ler."
      bottom={<p>© 2026 Leituras · Todos os direitos reservados </p>}
      aside={
        <ul className="mt-10 list-disc list-inside space-y-3 text-accent-soft">
          <li> Regista e acompanha as tuas leituras </li>
          <li> Descobre livros com base nos teus gostos</li>
          <li> Define objetivos de leitura anuais</li>
        </ul>
      }
    >
      <div className="w-full max-w-100">
        <h1 className="text-[26px] leading-tight font-bold tracking-tight">
          Iniciar sessão
        </h1>

        <p className="mt-1.5 text-sm leading-tight text-primary-soft">
          Bem-vindo(a) de volta! Acede à tua conta
        </p>

        <form className="mt-6 flex flex-col gap-4" onSubmit={handleLogin}>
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
                type={hide ? 'password' : 'text'}
                defaultValue={password}
                onChange={(e) => {
                  return setPassword(e.target.value);
                }}
              />
              <button
                type="button"
                aria-label={
                  hide ? 'Mostrar palavra-passe' : 'Esconder palavra-passe'
                }
                className="absolute inset-y-0 right-0 px-3.5"
                onClick={() => setHide((p) => !p)}
              >
                <img src={eyeIcon} alt="" className="size-4.5" />
              </button>
            </div>
            {error.password && (
              <p className="text-xs text-red-700">{error.password[0]}</p>
            )}
          </div>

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
            {issubmitting ? 'A entrar...' : 'Continuar'}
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
          <p>Não tens conta?</p>
          <button
            type="button"
            className="font-bold underline"
            onClick={() => navigate('/register')}
          >
            Criar conta
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}
