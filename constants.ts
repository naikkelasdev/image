import { GeneratedImage, ReferenceImage, AnalysisData, InspirationItem } from './types';

export const MOCK_GALLERY_IMAGES: GeneratedImage[] = [
  {
    id: '1',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKMMausIaSwD1u0IeP_5M1GTjbf2VEzL6jYN1cgkA3ZlGdsZTsuxwrLaJMFQMSpQTHVfT_mjBpFyQKdQdbHdD6acIaCRcCLkU0caIb9b0szamTJOa9rbZ9jRDq2fPKVI9TWslZNf2XmqAyPwUb_K-ArNtgiWHbpPBwkkGtf9EEjczzIxR23dTN9IEK5bc8kLqW_9W-ERnRKy6Gfl4z8emO6CLP6C9f_av5JjUAWJMoJt_Ir_sSS8ZN03mGSWam1imrvgYOohsLl5X-',
    prompt: 'Neon City',
    date: 'Today',
    aspectRatio: '4:5',
    liked: false
  },
  {
    id: '2',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBba-y8K0FheycvH9rWpOqozxbBLVBxtdnTpQCNNMexVzL2NGNUEGCmz5Sceux6qAWRYjfEY_uZS9L6mhR-V8NwAwawS6sIHM_OhS6h93G16GvnYrB9mSDvmj6bN8qYHmJPe4V_jROdq3b_4cqoAnEq1L0fOsknwb-yLJtaFXG9zgjdjQBxCBG5eJ0b-UCWFT8BfPc-XVoGCWfYxEbLta3uaJrAHKQbfk1S9_XEMO7-Z27Jrb4DZN2LXvZFbRi7uJl-NvfFwk2exiq5',
    prompt: 'Cyberpunk',
    date: 'Today',
    aspectRatio: '4:5',
    liked: true
  },
  {
    id: '3',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAplXsEfA9ZB74sigYaUefpL9BPs6wQcGh2esCgaAcdvBKbQxw3uMTcjImBOfgQOe5suJGy6x3fg1YtAWRPIcsV1Ie_9WVpG9NdvwmM6wv-wFzpaTTmxtl_hU-haWCJu7XdvTGuouZ60RdR6RvncHRSKE80S7UbSotoYtopnFCJTFfl3JhuL38NeU1b9gyfZ368DAwK5GGYulJ5S0_BeN2qrrZmPoF5zu4FnsTiNC7-MkK3v_05m1lCMzMxIOXq6qDs2d4dW4lI8jDM',
    prompt: 'Abstract Purple',
    date: 'Today',
    aspectRatio: '4:5',
    liked: false
  },
  {
    id: '4',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJdFE8hBxg-RAoIQe7VewgKDyT-T5JKr3DpZHFdMkJRFicTJS3GxNrf8bx7YUvSErEdDYwY2cbSdKgBB-gYUHu5TFGWCn0j-NMqtVEeqxHc48Hm1yYEPBQOg8Ie5HCCfjs1bYuynge_4c0LER16P6xpgOtfAWCVohiZrWuGvr8I26cO4V-PT1U8z_Au6K7G4F7wafb4mFfNRduRa1D7DzARjB3ymuXVHd_JGxrs2PfLYXB83NNMU7UTZ1tOpECDnh6qXi7vIJeOUjB',
    prompt: 'Sci-Fi Portrait',
    date: 'Today',
    aspectRatio: '4:5',
    liked: true
  },
   {
    id: '5',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5oOPu2e7IKwfU88zdFNTI39aYs0n_sVGMl58l29TGXUbPiEEQkRr3Rq1IVEVbM1OeefYlCIcJmQKlWEFO_4_7izvjb18R3BFNMG7-dmo5pjiM6oiuItWu67FdvQ6R4KR88DbTnVN4Qwo5J9OSSAsJya-dFH8l1b1d0LL0ju2pTZiALY2bhAiccdDI_jtswyhxyyHwykYz5Ee9nDsdeThvBlgppIh1FTv2LH0A-i2r441u9M7KvyfXtcjJ1xidZfjPnFkXNr_-QAzZ',
    prompt: 'Digital Surrealism',
    date: 'Today',
    aspectRatio: '4:5',
    liked: false
  },
  {
    id: '6',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfgb-YXSXKC38a_PgMuQim3vzxxRUfjhSAaMf9qGaNo-gaqnQohohWhBO21-bkCjLi23T-ZgFSy_tKwZWocAzccfUun-Txkqy0rtp76RbtLSW7lGpCkQJgPgcNmS-yxqMQpPrZ2zbFyYfpzlWPPcOVEDouZVZGj5jkVPq6vZrP9lI7cmAXjD3Rt12uO9vQRhev7yC4HHgjvjw22JO2e__xhymZlRjt1qQa0tl7xo5XH0rl85ByXWKV_oHTGxlY2I9BBtCOuC2BURL6',
    prompt: '3D Render',
    date: 'Today',
    aspectRatio: '4:5',
    liked: false
  }
];

export const MOCK_REFERENCES: ReferenceImage[] = [
    { id: '1', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaP9kQ2alLqmBTWtcMNzRX6ST4WThWy5EJ7uhGzz-TU3a-P19Emf8sn2CfeEWvpVoTF0gMuoQf59FZz06sI1Pb0NPKtrYyyeX0-bIqKY44R4YupQF8xBvyKJnjKBCWlRDIGe_f9zyFqmITAxth3LfnTLFWVrfjJiywSKcyAUO_2EZLVwNaJJkV9BJDlrglreXTHWnjuokk8CtUyJHDOmiS8cnw53imqZDf4kDJ2RQ8-CNt2_tEVRwanB8zSc2nmPvOyHHfQRBEQxGv' },
    { id: '2', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAplXsEfA9ZB74sigYaUefpL9BPs6wQcGh2esCgaAcdvBKbQxw3uMTcjImBOfgQOe5suJGy6x3fg1YtAWRPIcsV1Ie_9WVpG9NdvwmM6wv-wFzpaTTmxtl_hU-haWCJu7XdvTGuouZ60RdR6RvncHRSKE80S7UbSotoYtopnFCJTFfl3JhuL38NeU1b9gyfZ368DAwK5GGYulJ5S0_BeN2qrrZmPoF5zu4FnsTiNC7-MkK3v_05m1lCMzMxIOXq6qDs2d4dW4lI8jDM', isMain: true },
    { id: '3', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKMMausIaSwD1u0IeP_5M1GTjbf2VEzL6jYN1cgkA3ZlGdsZTsuxwrLaJMFQMSpQTHVfT_mjBpFyQKdQdbHdD6acIaCRcCLkU0caIb9b0szamTJOa9rbZ9jRDq2fPKVI9TWslZNf2XmqAyPwUb_K-ArNtgiWHbpPBwkkGtf9EEjczzIxR23dTN9IEK5bc8kLqW_9W-ERnRKy6Gfl4z8emO6CLP6C9f_av5JjUAWJMoJt_Ir_sSS8ZN03mGSWam1imrvgYOohsLl5X-' },
    { id: '4', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBba-y8K0FheycvH9rWpOqozxbBLVBxtdnTpQCNNMexVzL2NGNUEGCmz5Sceux6qAWRYjfEY_uZS9L6mhR-V8NwAwawS6sIHM_OhS6h93G16GvnYrB9mSDvmj6bN8qYHmJPe4V_jROdq3b_4cqoAnEq1L0fOsknwb-yLJtaFXG9zgjdjQBxCBG5eJ0b-UCWFT8BfPc-XVoGCWfYxEbLta3uaJrAHKQbfk1S9_XEMO7-Z27Jrb4DZN2LXvZFbRi7uJl-NvfFwk2exiq5' },
    { id: '5', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdg_MSbFfrQ_hDtbfxiOvI1lB0rWDPNF75OPGQfyTfuOAUuYGgfc1FNoFDJdGZA7NKXYYkT4yOLRMKKEbq3XEMsHS66bUGpEIFSQY-7s8ly3KwTepT0KyLYvNQRcprbbj1CueCxKDJ9WzEaRE4bs9rKzzbPggTMIVTUgiB4TGo5ipexyKL0ye06KvoyEBMkcTFaMzcqoHDzO81ECsNrg4JPsxlsjreIvaPrOEXOotrEqr-w1f55ckPbfMugcHU5YoEflrZVrilWlHF' },
    { id: '6', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAC2mRtKLv_DtLLGzboiVaSS9CkA7zJJDXmVsX7SPgsbZIxD9Xg7MTNaxTakjEh1JyXdwmfRMP0E-nHYVb-Ft7TYFQpE1GamjVZ0_IzvgmCZInZyzWtXgxT7cmLvhklGVVfssZQ534evzTonvWCMNa1Yp-Ks4ePPdkyIwRZligT0rFPH4wWWxKqC5-00tFY6D94J0ygdiThslqaBeAOslOj5BRYcRkZSkHKEMjFF_g5yT5Xx1xe8Feoz_B9xkU8lEU1EJEcJzCPtw2j' },
];

export const ANALYSIS_MOCK: AnalysisData = {
  dimensions: '1024x1024',
  modelHash: 'sdxl_base_v1-0',
  sampler: 'DPM++ 2M Karras',
  steps: 30,
  seed: '8475923145',
  model: 'Stable Diffusion XL 1.0',
  cfgScale: 7.5,
  prompt: 'Futuristic cyberpunk character, 3d render, octane render, unreal engine 5, hyper-detailed, neon lights, purple and blue hoodie, dark background, cinematic lighting, 8k resolution',
  negativePrompt: 'blurry, low quality, pixelated, distorted features, bad anatomy, text, watermark, signature, deformed hands, extra fingers, cartoonish',
};

export const INSPIRATION_IMAGES: InspirationItem[] = [
  {
    id: '1',
    title: 'Eldric the Void-Walker',
    model: 'Midjourney v6',
    views: '2.4k',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaP9kQ2alLqmBTWtcMNzRX6ST4WThWy5EJ7uhGzz-TU3a-P19Emf8sn2CfeEWvpVoTF0gMuoQf59FZz06sI1Pb0NPKtrYyyeX0-bIqKY44R4YupQF8xBvyKJnjKBCWlRDIGe_f9zyFqmITAxth3LfnTLFWVrfjJiywSKcyAUO_2EZLVwNaJJkV9BJDlrglreXTHWnjuokk8CtUyJHDOmiS8cnw53imqZDf4kDJ2RQ8-CNt2_tEVRwanB8zSc2nmPvOyHHfQRBEQxGv',
    analysis: {
      url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDaP9kQ2alLqmBTWtcMNzRX6ST4WThWy5EJ7uhGzz-TU3a-P19Emf8sn2CfeEWvpVoTF0gMuoQf59FZz06sI1Pb0NPKtrYyyeX0-bIqKY44R4YupQF8xBvyKJnjKBCWlRDIGe_f9zyFqmITAxth3LfnTLFWVrfjJiywSKcyAUO_2EZLVwNaJJkV9BJDlrglreXTHWnjuokk8CtUyJHDOmiS8cnw53imqZDf4kDJ2RQ8-CNt2_tEVRwanB8zSc2nmPvOyHHfQRBEQxGv',
      dimensions: '1024x1536',
      modelHash: 'mj_v6_alpha',
      sampler: 'MJ Default',
      steps: 50,
      seed: '293847561',
      model: 'Midjourney v6',
      cfgScale: 6.0,
      prompt: 'Eldric the Void-Walker, male elf rogue, wearing obsidian leather armor with glowing purple runes, holding twin daggers dripping with shadow energy, standing in a misty ancient ruin, moonlight, cinematic lighting, detailed face, white hair, violet eyes, 8k, unreal engine 5 render --ar 2:3 --v 6.0',
      negativePrompt: 'deformed, blurry, low quality, pixelated, ugly face, distorted hands, missing fingers, extra limbs, bad anatomy, text, watermark',
      structuredPrompt: {
        subject: 'Eldric the Void-Walker, male elf rogue with white hair and violet eyes',
        medium: '3D Render, Unreal Engine 5',
        style: 'High Fantasy, Photorealistic, 8k Resolution',
        lighting: 'Cinematic lighting, Moonlight, Glowing purple runes',
        composition: 'Standing in a misty ancient ruin, holding twin daggers dripping with shadow energy'
      }
    }
  }
];