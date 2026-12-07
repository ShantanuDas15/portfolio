export const profile = {
  name: 'Shantanu Das',
  role: ['Backend Developer', 'FastAPI & PyTorch'],
  pitch:
    'I build APIs that keep machine-learning models responsive: queues, limits, failure handling and tests around the inference.',
  about:
    'I’m a software engineer at Sysfore Technologies in Bangalore, building FastAPI services and background jobs. In my own projects I take PyTorch models for voice and images and run them as deployed web applications.',
  email: 'shantanudas1361@gmail.com',
  github: 'https://github.com/ShantanuDas15',
  linkedin: 'https://www.linkedin.com/in/shantanu-das-swe/',
  // Direct download from Google Drive. Upload new versions to the same Drive file
  // to keep this link, and keep the phone number out of that file.
  resume: 'https://drive.google.com/uc?export=download&id=1uzOj1uKY_7rtO-A7gb3_BzGM4zw8fh3P',
  panel: {
    role: 'Backend Developer',
    current: 'Associate Software Engineer, Sysfore',
    backend: ['FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    ml: ['PyTorch', 'GANs', 'Text-to-Speech'],
    projects: ['CloneVoice', 'NeuralLens'],
  },
  metrics: [
    {
      value: '75.4 → 10.6 s',
      ratio: 10.6 / 75.4,
      label: 'PyTorch vocoding on 2 CPUs, after sizing torch threads',
    },
    {
      value: '6.7 → 1.3 GB',
      ratio: 1.3 / 6.7,
      label: 'Memory over 30 requests, after fixing a leak',
    },
    { value: '54', label: 'REST endpoints across 4 roles in a partner portal backend, built solo' },
    { value: '1,758', label: 'pytest tests in CloneVoice' },
  ],
  focus: [
    {
      title: 'Backend APIs',
      text: 'Approval workflows, access control, optimistic locking and idempotent jobs.',
    },
    {
      title: 'Generative ML',
      text: 'Text-to-speech and GAN super-resolution, served with queues and fallbacks.',
    },
    { title: 'Full stack', text: 'React and Next.js front ends, Docker, CI and deployment.' },
  ],
};
