'use client';
import Link from 'next/link';
import { useActionState } from 'react';
import { inscrever } from '@/app/actions/newsletter';

export default function NewsletterForm() {
  const [estado, action, pending] = useActionState(inscrever, null);

  return (
    <>
      <form className="flex flex-row gap-[20px] flex-wrap justify-center w-full max-w-[1200px]" action={action}>
        <fieldset disabled={pending} className="min-w-0 flex flex-row gap-[20px] flex-wrap justify-center border-none p-0">
          <p className="m-0">
            <input 
              type="text" 
              name="nome"
              autoComplete="given-name"
              aria-label="Seu nome"
              maxLength={60}
              placeholder="Digite seu nome" 
              className="bg-input-bg text-white rounded-[5px] p-[10px] border border-[#666] w-[300px] max-w-full transition-all duration-300 hover:bg-input-hover focus:outline-none focus:bg-[#1a1a1a] focus:border-input-focus focus:shadow-[0_0_10px_var(--color-input-focus)]"
              required 
            />
          </p>
          <p className="m-0">
            <input 
              type="email" 
              name="email"
              autoComplete="email"
              aria-label="Seu e-mail"
              placeholder="seuemail@exemplo.com" 
              className="bg-input-bg text-white rounded-[5px] p-[10px] border border-[#666] w-[300px] max-w-full transition-all duration-300 hover:bg-input-hover focus:outline-none focus:bg-[#1a1a1a] focus:border-input-focus focus:shadow-[0_0_10px_var(--color-input-focus)]"
              required 
            />
          </p>
          <p className="m-0 flex justify-center">
            <button 
              type="submit" 
              className="self-center px-[15px] py-[10px] border-none rounded-[5px] transition-all duration-300 text-white font-bold bg-gradient-to-br from-primary-light to-primary hover:scale-110 hover:shadow-[0_0_5px_var(--color-primary),0_0_15px_var(--color-primary),0_0_25px_var(--color-primary)] outline-none cursor-pointer"
            >
              {pending ? 'Enviando...' : 'Cadastrar'}
            </button>
          </p>
        </fieldset>
        <input type="text" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      </form>
      <p role="status" className={`text-center text-[15px] m-0 ${estado?.ok ? 'text-green-300' : 'text-red-300'}`}>
        {estado?.mensagem}
      </p>
      <p className="text-center text-[13px] text-gray-300 m-0">
        Ao se cadastrar, você concorda com a{' '}
        <Link href="/privacidade" className="underline">Política de Privacidade</Link>.
      </p>
    </>
  );
}
