import React from 'react';

export const LoginPage: React.FC = () => {
  return (
    <div className="flex w-full h-screen font-display bg-background-dark text-text-main">
      {/* Left Side - Hero/Branding */}
      <div className="hidden lg:flex w-1/2 relative bg-surface-dark overflow-hidden items-center justify-center">
        <img 
          alt="AI Generated Art" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCo7KW_Pd5Pc78n70g4_TE9FfiVm_Hwclwvmxzl4e-jCfj3ioBOLR3Zh-4w_9TWCrPrDqN6E5iBSntLPE-NLRcIsI02_YUaG-5jN4yLzaNUVruaIBNJkf3lLNdm7-B7KteZddQASV6pO5XxsCzA1SZZIov8RNK19UZnf8n7UqGnPxYdOWmRro1p-mAA5-CXG2jPYWJz2PdYgfVUAlN0ydNnffCbJ0WPO7q_P3IYiCq3MEpgzlE5N6jVu9Pu45thK6PtML6ZZaOMz6yb"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background-dark/80 via-transparent to-transparent"></div>
        
        <div className="relative z-10 p-12 flex flex-col h-full justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center shadow-lg shadow-primary/30">
              <span className="material-icons-outlined text-white text-2xl">auto_awesome</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">Naikkelas</span>
          </div>
          
          <div className="max-w-md">
            <h1 className="text-5xl font-bold mb-6 text-white leading-tight">
              Ignite your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">imagination</span>
            </h1>
            <p className="text-lg text-text-muted leading-relaxed">Experience the next generation of AI-powered creative tools. Transform text into breathtaking visuals in seconds.</p>
            
            <div className="mt-8 flex items-center space-x-4">
              <div className="flex -space-x-3">
                <img alt="User" className="w-10 h-10 rounded-full border-2 border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaP9kQ2alLqmBTWtcMNzRX6ST4WThWy5EJ7uhGzz-TU3a-P19Emf8sn2CfeEWvpVoTF0gMuoQf59FZz06sI1Pb0NPKtrYyyeX0-bIqKY44R4YupQF8xBvyKJnjKBCWlRDIGe_f9zyFqmITAxth3LfnTLFWVrfjJiywSKcyAUO_2EZLVwNaJJkV9BJDlrglreXTHWnjuokk8CtUyJHDOmiS8cnw53imqZDf4kDJ2RQ8-CNt2_tEVRwanB8zSc2nmPvOyHHfQRBEQxGv"/>
                <img alt="User" className="w-10 h-10 rounded-full border-2 border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAplXsEfA9ZB74sigYaUefpL9BPs6wQcGh2esCgaAcdvBKbQxw3uMTcjImBOfgQOe5suJGy6x3fg1YtAWRPIcsV1Ie_9WVpG9NdvwmM6wv-wFzpaTTmxtl_hU-haWCJu7XdvTGuouZ60RdR6RvncHRSKE80S7UbSotoYtopnFCJTFfl3JhuL38NeU1b9gyfZ368DAwK5GGYulJ5S0_BeN2qrrZmPoF5zu4FnsTiNC7-MkK3v_05m1lCMzMxIOXq6qDs2d4dW4lI8jDM"/>
                <img alt="User" className="w-10 h-10 rounded-full border-2 border-background-dark" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKMMausIaSwD1u0IeP_5M1GTjbf2VEzL6jYN1cgkA3ZlGdsZTsuxwrLaJMFQMSpQTHVfT_mjBpFyQKdQdbHdD6acIaCRcCLkU0caIb9b0szamTJOa9rbZ9jRDq2fPKVI9TWslZNf2XmqAyPwUb_K-ArNtgiWHbpPBwkkGtf9EEjczzIxR23dTN9IEK5bc8kLqW_9W-ERnRKy6Gfl4z8emO6CLP6C9f_av5JjUAWJMoJt_Ir_sSS8ZN03mGSWam1imrvgYOohsLl5X-"/>
                <div className="w-10 h-10 rounded-full border-2 border-background-dark bg-surface-hover flex items-center justify-center text-xs font-medium text-white">2k+</div>
              </div>
              <div className="text-sm text-text-muted">
                <span className="text-white font-semibold">2,000+</span> creators joined today
              </div>
            </div>
          </div>
          
          <div className="text-sm text-text-muted/60">
            © 2024 Naikkelas AI. All rights reserved.
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 bg-background-dark flex flex-col justify-center items-center p-8 relative">
        {/* Mobile Header */}
        <div className="lg:hidden absolute top-8 left-8 flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="material-icons-outlined text-white text-xl">auto_awesome</span>
          </div>
          <span className="text-xl font-bold text-white">Naikkelas</span>
        </div>

        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-white tracking-tight">Welcome back</h2>
            <p className="mt-2 text-text-muted">Please enter your details to sign in.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-text-muted mb-2" htmlFor="email">Email address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-icons-outlined text-text-muted group-focus-within:text-primary transition-colors text-xl">mail</span>
                </div>
                <input 
                  className="w-full pl-10 bg-input-dark border border-border-dark text-white rounded-xl focus:ring-primary focus:border-primary block p-3 placeholder-text-muted/50 transition-all shadow-sm" 
                  id="email" 
                  name="email" 
                  placeholder="name@company.com" 
                  required 
                  type="email"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-text-muted" htmlFor="password">Password</label>
                <a className="text-sm font-medium text-primary hover:text-primary-hover transition-colors" href="#">Forgot Password?</a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-icons-outlined text-text-muted group-focus-within:text-primary transition-colors text-xl">lock</span>
                </div>
                <input 
                  className="w-full pl-10 bg-input-dark border border-border-dark text-white rounded-xl focus:ring-primary focus:border-primary block p-3 placeholder-text-muted/50 transition-all shadow-sm" 
                  id="password" 
                  name="password" 
                  placeholder="••••••••" 
                  required 
                  type="password"
                />
              </div>
            </div>

            <button 
              className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-primary/25 text-sm font-semibold text-white bg-gradient-to-r from-primary to-purple-600 hover:from-primary-hover hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary focus:ring-offset-surface-dark transition-all transform hover:-translate-y-0.5" 
              type="submit"
            >
              Sign in to account
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border-dark"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-background-dark text-text-muted">or</span>
            </div>
          </div>

          <button className="w-full flex items-center justify-center space-x-3 py-3 px-4 border border-border-dark rounded-xl bg-surface-dark hover:bg-surface-hover hover:border-gray-600 transition-all duration-200 group">
            <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
            </svg>
            <span className="font-medium text-white group-hover:text-white">Continue with Google</span>
          </button>

          <p className="mt-8 text-center text-sm text-text-muted">
            Don't have an account? <a className="font-semibold text-primary hover:text-primary-hover transition-colors" href="#">Sign up for free</a>
          </p>
        </div>
      </div>
    </div>
  );
};