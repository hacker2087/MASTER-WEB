import { useState } from 'react';
import { services, getIconComponent } from '@/data/services';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ShoppingCart, Search, MessageCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

const WHATSAPP_NUMBER = '+18297702378';

interface CartItem {
  service: typeof services[0];
  quantity: number;
}

export function Store() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal<HTMLDivElement>();

  // Extraer categorías únicas
  const categories = [...new Set(services.map(s => s.category))];

  // Filtrar servicios
  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? service.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  // Agregar al carrito
  const addToCart = (service: typeof services[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.service.id === service.id);
      if (existing) {
        return prev.map(item =>
          item.service.id === service.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { service, quantity: 1 }];
    });
    setSelectedService(null);
  };

  // Eliminar del carrito
  const removeFromCart = (serviceId: number) => {
    setCart(prev => prev.filter(item => item.service.id !== serviceId));
  };

  // Calcular total
  const cartTotal = cart.reduce((sum, item) => sum + (item.service.price * item.quantity), 0);

  // Generar mensaje de WhatsApp
  const generateWhatsAppMessage = () => {
    const items = cart.map(item =>
      `• ${item.service.name} x${item.quantity} = $${item.service.price * item.quantity} DOP`
    ).join('\n');

    return encodeURIComponent(
      `¡Hola! Me interesan los siguientes servicios de Tienda MASTER:\n\n${items}\n\n*Total: $${cartTotal} DOP*\n\n¿Podemos coordinar?`
    );
  };

  const openWhatsApp = () => {
    const message = generateWhatsAppMessage();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <section id="tienda" className="section relative overflow-hidden bg-black pb-32">
      {/* Cinematic Background Atmosphere */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-blue-600/5 blur-[150px] animate-pulse-glow"
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-sky-600/5 blur-[120px] rounded-full translate-x-1/2 translate-y-1/2 animate-pulse-glow"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(142,45,226,0.1),transparent_50%)]" />
      </div>

      <div className="container relative z-10">
        {/* Header Section */}
        <div
          ref={titleRef}
          className={`text-center mb-24 transition-all duration-1000 ease-out ${titleVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
        >
          <div className="inline-flex items-center gap-3 px-6 py-2 cinematic-glass rounded-full mb-8">
            <div className="w-2 h-2 bg-sky-500 rounded-full animate-pulse" />
            <span className="text-xs font-black uppercase tracking-[0.4em] text-white/50">
              Servicios Premium • Edición 2026
            </span>
          </div>
          <h2 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter">
            PRO <span className="crystal-text"></span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed">
            Impulsa tu presencia digital con soluciones de <span className="text-white">alto rendimiento</span> y diseño de vanguardia.
          </p>
        </div>

        {/* Global Controls */}
        <div className="flex flex-col gap-8 mb-16">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            {/* Search Bar - Cinematic Style */}
            <div className="relative w-full lg:flex-1 group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-sky-500 transition-colors" />
              <input
                type="text"
                placeholder="Explorar soluciones..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-16 pr-8 py-5 cinematic-glass bg-white/5 rounded-[2rem] text-white placeholder-white/20 focus:outline-none focus:ring-2 ring-sky-500/20 transition-all text-lg font-medium"
              />
            </div>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="group relative px-10 py-5 rounded-[2.5rem] font-black text-lg transition-all duration-500 hover:scale-105 active:scale-95 shadow-premium overflow-hidden w-full lg:w-auto"
            >
              <div className="absolute inset-0 bg-white" />
              <div className="relative flex items-center justify-center gap-3 text-black">
                <ShoppingCart className="w-5 h-5" />
                CESTA
                {cart.length > 0 && (
                  <span className="px-3 py-1 bg-red-600 text-white text-[10px] rounded-full">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </div>
            </button>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-8 py-3 rounded-2xl text-[10px] font-black tracking-[0.3em] transition-all duration-500 ${selectedCategory === null
                ? 'bg-white text-black shadow-lg'
                : 'cinematic-glass text-white/40 hover:text-white hover:bg-white/10'
                }`}
            >
              TODOS
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                className={`px-8 py-3 rounded-2xl text-[10px] font-black tracking-[0.3em] whitespace-nowrap transition-all duration-500 ${selectedCategory === cat
                  ? 'bg-sky-600 text-white shadow-lg shadow-sky-500/20'
                  : 'cinematic-glass text-white/40 hover:text-white hover:bg-white/10'
                  }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredServices.map((service, index) => {
            const IconComponent = getIconComponent(service.icon);
            return (
              <div
                key={service.id}
                className="group relative flex flex-col cinematic-glass p-8 rounded-[2.5rem] border-white/5 transition-all duration-700 hover:scale-[1.03] hover:-translate-y-4 cursor-pointer overflow-hidden"
                onClick={() => setSelectedService(service)}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-sky-500/20 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Icon Container */}
                <div className="relative w-16 h-16 bg-white/5 rounded-3xl flex items-center justify-center mb-8 group-hover:rotate-12 transition-all duration-700 border border-white/10 shadow-lg">
                  <IconComponent className="w-7 h-7 text-sky-400 group-hover:text-sky-300 transition-colors" />
                </div>

                {/* Content */}
                <span className="text-[10px] font-black tracking-[0.4em] text-sky-500 mb-3 opacity-60">
                  {service.category.toUpperCase()}
                </span>

                <h3 className="text-2xl font-black text-white mb-4 tracking-tighter leading-tight group-hover:text-sky-400 transition-colors">
                  {service.name}
                </h3>

                <p className="text-sm text-gray-400 mb-8 font-medium leading-relaxed line-clamp-3">
                  {service.description}
                </p>

                {/* Footer of Card */}
                <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Inversión</span>
                    <div className="text-2xl font-black text-white tracking-tighter">
                      ${service.price}
                      <span className="text-[10px] font-bold text-gray-500 ml-1">DOP</span>
                    </div>
                  </div>

                  <button
                    className="w-12 h-12 bg-white/5 border border-white/10 hover:bg-white hover:text-black rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 active:scale-95"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(service);
                    }}
                    title="Añadir al carrito"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mensaje si no hay resultados */}
        {filteredServices.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">No se encontraron servicios</h3>
            <p className="text-gray-400">Intenta con otros términos de búsqueda</p>
          </div>
        )}
      </div>

      {/* Modal de detalle de servicio */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="bg-[#0b0b0f]/85 border-white/10 text-white max-w-3xl overflow-hidden backdrop-blur-3xl rounded-[2.5rem] shadow-[0_50px_140px_rgba(0,0,0,0.7)]">
          {selectedService && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-[0_15px_40px_rgba(0,0,0,0.35)]">
                    {(() => {
                      const IconComponent = getIconComponent(selectedService.icon);
                      return <IconComponent className="w-8 h-8 text-white/90" />;
                    })()}
                  </div>
                  <div>
                    <DialogTitle className="text-3xl font-black text-white tracking-tight">
                      {selectedService.name}
                    </DialogTitle>
                    <DialogDescription className="text-white/50 uppercase tracking-[0.3em] text-[10px] font-black mt-1">
                      {selectedService.category}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="mt-6 grid md:grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10">
                    <p className="text-white/70 leading-relaxed">
                      {selectedService.description}
                    </p>
                  </div>

                  <div className="p-6 rounded-[2rem] bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Precio</span>
                      <div className="text-3xl font-black text-white mt-1">
                        ${selectedService.price}
                        <span className="text-sm font-bold text-white/40 ml-1">DOP</span>
                      </div>
                    </div>
                    <button
                      onClick={() => addToCart(selectedService)}
                      className="px-6 py-4 bg-white text-black rounded-[1.2rem] font-black tracking-[0.2em] transition-all hover:scale-[1.03] active:scale-[0.98] flex items-center justify-center gap-2 w-full sm:w-auto"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      AGREGAR
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  <div className="p-6 rounded-[2rem] bg-white/5 border border-white/10">
                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-3">Entrega</div>
                    <ul className="space-y-3 text-white/70 text-sm">
                      <li className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-white/40" />
                        Coordinación directa por WhatsApp
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-white/40" />
                        Respuesta rápida en horario laboral
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-white/40" />
                        Pago y entrega acordados contigo
                      </li>
                    </ul>
                  </div>

                  {/* Botón de WhatsApp directo */}
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      `¡Hola! Me interesa el servicio: ${selectedService.name} ($${selectedService.price} DOP). ¿Podemos coordinar?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full px-6 py-5 bg-white/10 hover:bg-white/20 text-white rounded-[1.5rem] font-black tracking-[0.2em] transition-all flex items-center justify-center gap-3 border border-white/10"
                  >
                    <MessageCircle className="w-6 h-6" />
                    CONSULTAR POR WHATSAPP
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Modal del carrito */}
      <Dialog open={isCartOpen} onOpenChange={setIsCartOpen}>
        <DialogContent className="bg-[#0b0b0f]/80 border-white/10 text-white max-w-2xl max-h-[90vh] overflow-y-auto backdrop-blur-3xl rounded-[2.5rem] shadow-[0_40px_120px_rgba(0,0,0,0.6)]">
          <DialogHeader className="pb-4 border-b border-white/5">
            <DialogTitle className="text-3xl font-black text-white flex items-center gap-3 tracking-tight">
              <span className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-white/80" />
              </span>
              Cesta Master
            </DialogTitle>
          </DialogHeader>

          {cart.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-6">
                <ShoppingCart className="w-10 h-10 text-white/40" />
              </div>
              <p className="text-lg font-semibold text-white/70">Tu carrito está vacío</p>
              <p className="text-sm text-white/40 mt-2">Explora y añade servicios para continuar.</p>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {cart.map((item) => {
                const IconComponent = getIconComponent(item.service.icon);
                return (
                  <div
                    key={item.service.id}
                    className="flex items-center gap-5 p-5 rounded-[1.5rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-white/80" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-white truncate">{item.service.name}</h4>
                      <p className="text-xs text-white/50 uppercase tracking-widest">Cantidad: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-black text-white">
                        ${item.service.price * item.quantity}
                      </div>
                      <button
                        onClick={() => removeFromCart(item.service.id)}
                        className="text-[10px] font-black uppercase tracking-[0.2em] text-red-400 hover:text-red-300"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Total */}
              <div className="border-t border-white/10 pt-6 mt-6">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-sm font-black uppercase tracking-[0.3em] text-white/50">Total</span>
                  <span className="text-3xl font-black text-white">${cartTotal} DOP</span>
                </div>

                {/* Botón de WhatsApp */}
                <button
                  onClick={openWhatsApp}
                  className="w-full px-6 py-5 bg-white text-black rounded-[1.5rem] font-black tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-[0.99] flex items-center justify-center gap-3 shadow-[0_20px_60px_rgba(255,255,255,0.15)]"
                >
                  <MessageCircle className="w-6 h-6" />
                  COMPRAR POR WHATSAPP
                </button>

                <p className="text-center text-xs text-white/40 mt-4">
                  Serás redirigido a WhatsApp para coordinar el pago.
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
