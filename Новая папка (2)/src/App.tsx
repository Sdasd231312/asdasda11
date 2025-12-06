import { useState } from 'react';
import { Shield, Video, Keyboard, Cpu, EyeOff, Eye, Camera, Ban, Lock, User, CheckCircle, X, Check, AlertTriangle, ChevronDown, Github } from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-xl border-b border-gray-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Shield className="text-purple-500" size={28} />
              <span className="text-xl font-bold">ShadowChat</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-300 hover:text-white transition">Возможности</a>
              <a href="#security" className="text-gray-300 hover:text-white transition">Безопасность</a>
              <a href="#comparison" className="text-gray-300 hover:text-white transition">Сравнение</a>
              <a href="#download" className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-2 rounded-lg text-white font-semibold hover:scale-105 transition-transform">
                Скачать
              </a>
            </div>
            <button
              className="md:hidden text-white text-2xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              ☰
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-black/50 backdrop-blur-lg border-t border-gray-800">
            <div className="container mx-auto px-6 py-4 flex flex-col space-y-4">
              <a href="#features" className="text-gray-300 hover:text-white transition" onClick={() => setMobileMenuOpen(false)}>Возможности</a>
              <a href="#security" className="text-gray-300 hover:text-white transition" onClick={() => setMobileMenuOpen(false)}>Безопасность</a>
              <a href="#comparison" className="text-gray-300 hover:text-white transition" onClick={() => setMobileMenuOpen(false)}>Сравнение</a>
              <a href="#download" className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 rounded-lg text-white font-semibold text-center" onClick={() => setMobileMenuOpen(false)}>
                Скачать
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-indigo-900/20 via-transparent to-transparent"></div>
        <div className="container mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Твои секреты останутся <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">только между вами</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 mb-8 leading-relaxed">
                Анонимный видео-мессенджер для Windows с защитой от записи экрана и скриншотов.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a href="#download" className="bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-4 rounded-xl text-white font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-purple-500/50">
                  <div className="flex items-center justify-center gap-2">
                    <span>Скачать для Windows</span>
                  </div>
                  <span className="block text-sm font-normal opacity-80 mt-1">версия 1.0</span>
                </a>
                <a href="#features" className="bg-white/5 backdrop-blur-lg border border-white/10 px-8 py-4 rounded-xl text-white font-semibold text-lg hover:bg-white/10 transition flex items-center justify-center gap-2">
                  <Shield size={20} />
                  Узнать больше
                </a>
              </div>

              <div className="mt-12 flex flex-wrap gap-6 justify-center md:justify-start text-sm text-gray-400">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="text-green-500" size={16} />
                  <span>Без регистрации</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="text-green-500" size={16} />
                  <span>100% бесплатно</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="text-green-500" size={16} />
                  <span>Без VPN</span>
                </div>
              </div>
            </div>

            <div className="animate-fade-in">
              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:scale-105 transition-transform shadow-2xl shadow-purple-500/30">
                <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 relative overflow-hidden border-2 border-indigo-500/30">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-gray-400 text-sm ml-4">ShadowChat</span>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-white/5 backdrop-blur-lg rounded-lg p-4 text-right border border-white/5">
                      <p className="text-sm text-gray-300">Привет! Как дела?</p>
                      <span className="text-xs text-gray-500">14:23</span>
                    </div>
                    <div className="bg-purple-900/30 rounded-lg p-4 border border-purple-500/20">
                      <p className="text-sm text-gray-300">Отлично! Наконец-то мессенджер, где можно не бояться скриншотов</p>
                      <span className="text-xs text-gray-500">14:24</span>
                    </div>
                  </div>

                  <div className="absolute top-4 right-4 bg-red-500/20 border border-red-500 rounded-lg px-3 py-2 animate-pulse">
                    <div className="flex items-center gap-2">
                      <Ban className="text-red-500" size={16} />
                      <span className="text-xs text-red-400">Скриншот заблокирован</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Anti-Capture Technology Section */}
      <section id="features" className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Технология <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">Anti-Capture</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Попробуй сделать скриншот — увидишь черный квадрат. Наша DRM-защита блокирует OBS, Bandicam и системные скриншоты. Твои фото и видео невозможно слить.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:scale-105 transition-transform">
              <div className="text-center mb-4">
                <Eye className="text-green-500 mx-auto mb-3" size={40} />
                <h3 className="text-xl font-bold text-green-400">Что видишь ты</h3>
              </div>
              <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-4 border-2 border-indigo-500/30">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center">
                    <User className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="font-semibold">Анна</p>
                    <p className="text-xs text-green-400 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-green-400"></span>в сети
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-white/5 backdrop-blur-lg rounded-lg p-3 border border-white/5">
                    <p className="text-sm">Привет! Смотри это фото</p>
                  </div>
                  <div className="bg-white/5 backdrop-blur-lg rounded-lg p-2 border border-white/5">
                    <div className="bg-gray-700 rounded-lg w-full h-24 flex items-center justify-center text-gray-400">
                      🖼️ Фото
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 hover:scale-105 transition-transform">
              <div className="text-center mb-4">
                <Camera className="text-red-500 mx-auto mb-3" size={40} />
                <h3 className="text-xl font-bold text-red-400">Что видит скриншот</h3>
              </div>
              <div className="bg-black rounded-xl p-4 border-2 border-red-500/50 border-dashed flex items-center justify-center" style={{ height: '266px' }}>
                <div className="text-center">
                  <Ban className="text-red-500 mx-auto mb-4" size={60} />
                  <p className="text-red-400 font-bold text-lg">ЗАХВАТ ЗАБЛОКИРОВАН</p>
                  <p className="text-gray-500 text-sm mt-2">DRM-защита активна</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-400 mb-4">Блокирует популярные программы захвата:</p>
            <div className="flex flex-wrap justify-center gap-4">
              {['OBS Studio', 'Bandicam', 'ShareX', 'Windows Snipping Tool', 'Print Screen', 'Nvidia ShadowPlay'].map(app => (
                <span key={app} className="bg-white/5 backdrop-blur-lg border border-white/5 px-4 py-2 rounded-full text-sm">
                  {app}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security Features Section */}
      <section id="security" className="py-24 px-6 bg-black">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Дополнительные уровни <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">защиты</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:scale-105 transition-all hover:shadow-2xl hover:shadow-purple-500/30">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/50">
                <Keyboard className="text-white" size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Режим паники</h3>
              <p className="text-gray-400 leading-relaxed">
                Нажми одну клавишу, и приложение мгновенно исчезнет с экрана и панели задач.
              </p>
              <div className="mt-6 bg-white/5 backdrop-blur-lg border border-white/5 rounded-lg p-3">
                <code className="text-purple-400 font-mono">Ctrl + Shift + X</code>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:scale-105 transition-all hover:shadow-2xl hover:shadow-purple-500/30">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/50">
                <Cpu className="text-white" size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Хранение в RAM</h3>
              <p className="text-gray-400 leading-relaxed">
                Никаких следов на диске. Вся переписка хранится в оперативной памяти. Выключил ПК — данные исчезли навсегда.
              </p>
              <div className="mt-6 flex items-center justify-center space-x-2 text-sm text-gray-500">
                <span className="text-red-500">💾</span>
                <span>→</span>
                <span className="text-green-500">🧠</span>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:scale-105 transition-all hover:shadow-2xl hover:shadow-purple-500/30">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/50">
                <EyeOff className="text-white" size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Маскировка</h3>
              <p className="text-gray-400 leading-relaxed">
                Приложение может выглядеть как "Калькулятор" или "Системный драйвер" в списке процессов.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 justify-center">
                <span className="bg-white/5 backdrop-blur-lg border border-white/5 px-3 py-1 rounded text-xs">Калькулятор</span>
                <span className="bg-white/5 backdrop-blur-lg border border-white/5 px-3 py-1 rounded text-xs">System32</span>
              </div>
            </div>
          </div>

          <div className="mt-16 max-w-4xl mx-auto">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-center">Технические детали</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4">
                  <Shield className="text-purple-500 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold mb-2">Обход блокировок РКН</h4>
                    <p className="text-sm text-gray-400">Маскировка трафика под обычный веб-серфинг для стабильной работы без VPN.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Video className="text-purple-500 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold mb-2">HD видео P2P</h4>
                    <p className="text-sm text-gray-400">Прямое соединение между устройствами без серверов-посредников.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <User className="text-purple-500 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold mb-2">Полная анонимность</h4>
                    <p className="text-sm text-gray-400">Не требуется номер телефона, email или личные данные.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Lock className="text-purple-500 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-semibold mb-2">End-to-End шифрование</h4>
                    <p className="text-sm text-gray-400">Сообщения зашифрованы на уровне протокола.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table Section */}
      <section id="comparison" className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Почему <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">ShadowChat</span>?
            </h2>
            <p className="text-xl text-gray-400">Сравнение с обычными мессенджерами</p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left p-6 text-gray-400 font-semibold">Функция</th>
                    <th className="p-6 text-center">
                      <div className="text-gray-400 font-semibold">Обычные мессенджеры</div>
                      <div className="text-xs text-gray-600 mt-1">WhatsApp, Telegram, Viber</div>
                    </th>
                    <th className="p-6 text-center">
                      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent font-bold">ShadowChat</div>
                      <div className="text-xs text-purple-400 mt-1">Приватность прежде всего</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-800 hover:bg-white/5 transition">
                    <td className="p-6 font-medium">Защита от скриншотов</td>
                    <td className="p-6 text-center">
                      <X className="text-red-500 mx-auto" size={24} />
                      <div className="text-xs text-gray-500 mt-1">Нет</div>
                    </td>
                    <td className="p-6 text-center">
                      <Check className="text-green-500 mx-auto" size={24} />
                      <div className="text-xs text-gray-400 mt-1">DRM-защита</div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-800 hover:bg-white/5 transition">
                    <td className="p-6 font-medium">Нужен номер телефона</td>
                    <td className="p-6 text-center">
                      <Check className="text-yellow-500 mx-auto" size={24} />
                      <div className="text-xs text-gray-500 mt-1">Да</div>
                    </td>
                    <td className="p-6 text-center">
                      <X className="text-green-500 mx-auto" size={24} />
                      <div className="text-xs text-gray-400 mt-1">Не требуется</div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-800 hover:bg-white/5 transition">
                    <td className="p-6 font-medium">Работа в РФ без VPN</td>
                    <td className="p-6 text-center">
                      <AlertTriangle className="text-yellow-500 mx-auto" size={24} />
                      <div className="text-xs text-gray-500 mt-1">Медленно/Блокировки</div>
                    </td>
                    <td className="p-6 text-center">
                      <Check className="text-green-500 mx-auto" size={24} />
                      <div className="text-xs text-gray-400 mt-1">Быстро</div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-800 hover:bg-white/5 transition">
                    <td className="p-6 font-medium">Хранение на серверах</td>
                    <td className="p-6 text-center">
                      <Check className="text-yellow-500 mx-auto" size={24} />
                      <div className="text-xs text-gray-500 mt-1">Да (облако)</div>
                    </td>
                    <td className="p-6 text-center">
                      <X className="text-green-500 mx-auto" size={24} />
                      <div className="text-xs text-gray-400 mt-1">Только в RAM</div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-800 hover:bg-white/5 transition">
                    <td className="p-6 font-medium">Режим паники</td>
                    <td className="p-6 text-center">
                      <X className="text-red-500 mx-auto" size={24} />
                      <div className="text-xs text-gray-500 mt-1">Нет</div>
                    </td>
                    <td className="p-6 text-center">
                      <Check className="text-green-500 mx-auto" size={24} />
                      <div className="text-xs text-gray-400 mt-1">Мгновенно</div>
                    </td>
                  </tr>
                  <tr className="hover:bg-white/5 transition">
                    <td className="p-6 font-medium">Видео в HD</td>
                    <td className="p-6 text-center">
                      <Check className="text-green-500 mx-auto" size={24} />
                      <div className="text-xs text-gray-500 mt-1">Да</div>
                    </td>
                    <td className="p-6 text-center">
                      <Check className="text-green-500 mx-auto" size={24} />
                      <div className="text-xs text-gray-400 mt-1">P2P качество</div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Download CTA Section */}
      <section id="download" className="py-24 px-6 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-600 rounded-full filter blur-3xl"></div>
        </div>

        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Начни общаться <span className="bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">приватно</span>
            </h2>
            <p className="text-xl text-gray-400 mb-12">
              Скачай ShadowChat и получи полный контроль над своими разговорами
            </p>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl shadow-purple-500/50">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-left flex-1">
                  <h3 className="text-2xl font-bold mb-4">ShadowChat для Windows</h3>
                  <ul className="space-y-3 text-gray-400">
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
                      <span>Версия 1.0 (Stable)</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
                      <span>Windows 10/11 (64-bit)</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
                      <span>Размер: 45 МБ</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
                      <span>Бесплатно навсегда</span>
                    </li>
                  </ul>
                </div>

                <div className="text-center">
                  <button className="bg-gradient-to-r from-indigo-500 to-purple-600 px-12 py-6 rounded-2xl text-white font-bold text-xl hover:scale-105 transition-transform shadow-lg shadow-purple-500/50 mb-4 block">
                    <div className="text-3xl mb-2">🪟</div>
                    Скачать сейчас
                    <span className="block text-sm font-normal opacity-80 mt-1">Версия 1.0</span>
                  </button>
                  <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
                    <Lock size={12} />
                    Безопасная загрузка
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-4 text-sm">
              <a href="#" className="bg-white/5 backdrop-blur-lg border border-white/5 px-6 py-3 rounded-lg hover:bg-white/10 transition">
                Canary-сборка (beta)
              </a>
              <a href="#" className="bg-white/5 backdrop-blur-lg border border-white/5 px-6 py-3 rounded-lg hover:bg-white/10 transition">
                История версий
              </a>
              <a href="#" className="bg-white/5 backdrop-blur-lg border border-white/5 px-6 py-3 rounded-lg hover:bg-white/10 transition">
                Проверить хеш (SHA-256)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-950">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Частые вопросы</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                question: 'Насколько это легально?',
                answer: 'ShadowChat — это обычный мессенджер с дополнительными функциями приватности. Использование приложения полностью легально. Технология anti-capture используется в легитимных приложениях для защиты авторских прав (например, в кинотеатрах и стриминговых сервисах).'
              },
              {
                question: 'Как работает защита от скриншотов?',
                answer: 'Мы используем DRM-технологию (Digital Rights Management) на уровне видеодрайвера. Когда обнаруживается попытка захвата экрана, окно приложения автоматически заменяется черным изображением. Это работает с любыми программами записи: OBS, Bandicam, системными инструментами Windows.'
              },
              {
                question: 'Можно ли восстановить переписку после перезагрузки?',
                answer: 'Нет. Вся переписка хранится только в оперативной памяти (RAM). После выключения компьютера или закрытия приложения все сообщения удаляются безвозвратно. Это сделано специально для максимальной приватности.'
              },
              {
                question: 'Работает ли приложение без VPN?',
                answer: 'Да, ShadowChat работает в России без VPN. Мы используем технологию маскировки трафика под обычный HTTPS веб-серфинг, что позволяет обходить блокировки РКН и обеспечивать стабильное соединение.'
              },
              {
                question: 'Это действительно бесплатно?',
                answer: 'Да, ShadowChat полностью бесплатен и всегда будет таким. Мы не показываем рекламу, не продаем данные и не требуем подписок. Приватность — это право, а не привилегия.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl overflow-hidden">
                <button
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition"
                  onClick={() => toggleFAQ(index)}
                >
                  <span className="font-semibold text-lg">{faq.question}</span>
                  <ChevronDown
                    className={`transition-transform ${openFAQ === index ? 'rotate-180' : ''}`}
                    size={20}
                  />
                </button>
                {openFAQ === index && (
                  <div className="px-6 pb-6 text-gray-400">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-900 py-12 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="text-purple-500" size={24} />
                <span className="text-xl font-bold">ShadowChat</span>
              </div>
              <p className="text-gray-500 text-sm">
                Приватный мессенджер с защитой от захвата экрана.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Продукт</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#download" className="hover:text-white transition">Скачать</a></li>
                <li><a href="#features" className="hover:text-white transition">Возможности</a></li>
                <li><a href="#security" className="hover:text-white transition">Безопасность</a></li>
                <li><a href="#" className="hover:text-white transition">Canary-сборка</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Поддержка</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Документация</a></li>
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition">Связаться</a></li>
                <li><a href="#" className="hover:text-white transition">Сообщить об ошибке</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Правовая информация</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Политика конфиденциальности</a></li>
                <li><a href="#" className="hover:text-white transition">Условия использования</a></li>
                <li><a href="#" className="hover:text-white transition">Лицензия</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © 2024 ShadowChat. Все права защищены.
            </p>
            <div className="flex items-center space-x-6 text-gray-500">
              <a href="#" className="hover:text-white transition">
                <Github size={20} />
              </a>
              <a href="#" className="hover:text-white transition text-xl">
                ✈️
              </a>
              <a href="#" className="hover:text-white transition text-xl">
                💬
              </a>
            </div>
          </div>

          <div className="mt-8 bg-white/5 backdrop-blur-lg border border-white/5 rounded-lg p-4 text-center">
            <p className="text-xs text-gray-500">
              ℹ️ Внимание: Используйте ShadowChat ответственно. Приложение предназначено для защиты личной приватности. Разработчики не несут ответственности за незаконное использование программного обеспечения.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
