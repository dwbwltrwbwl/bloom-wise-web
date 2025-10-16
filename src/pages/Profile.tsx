import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Edit, LogOut, Save, X, Camera, Mail, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LeafDecoration } from "@/components/LeafDecoration";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: "Александр Иванов",
    email: "alexander@mail.ru",
    phone: "+7 (999) 123-45-67"
  });
  const [editData, setEditData] = useState(userData);

  const handleSave = () => {
    setUserData(editData);
    setIsEditing(false);
    toast({
      title: "✅ Профиль обновлен",
      description: "Ваши данные успешно сохранены",
    });
  };

  const handleCancel = () => {
    setEditData(userData);
    setIsEditing(false);
  };

  const handleLogout = () => {
    toast({
      title: "👋 До встречи!",
      description: "Вы успешно вышли из аккаунта",
    });
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-background relative">
      <LeafDecoration position="top-right" />
      <LeafDecoration position="bottom-left" />

      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate(-1)} 
            className="text-primary hover:bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-semibold text-foreground">Профиль</h1>
          <div className="w-10" />
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-2xl space-y-6">
        {/* User Card */}
        <div className="bg-card rounded-3xl p-8 shadow-lg border border-border">
          {/* Avatar Section */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative group">
              <Avatar className="w-32 h-32 border-4 border-primary/20">
                <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-primary-foreground text-3xl font-semibold">
                  {userData.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <button className="absolute bottom-2 right-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg hover:bg-primary/90 transition-all opacity-0 group-hover:opacity-100">
                <Camera size={20} />
              </button>
            </div>
            
            {!isEditing ? (
              <div className="text-center mt-4">
                <h2 className="text-2xl font-bold text-foreground mb-1">{userData.name}</h2>
                <p className="text-muted-foreground">{userData.email}</p>
              </div>
            ) : (
              <div className="w-full max-w-xs mt-6 space-y-4">
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-sm font-medium flex items-center gap-2">
                    <User size={16} />
                    Имя и фамилия
                  </Label>
                  <Input
                    id="name"
                    value={editData.name}
                    onChange={(e) => setEditData({...editData, name: e.target.value})}
                    className="h-12 rounded-2xl border-2 border-primary/20 focus:border-primary transition-colors"
                    placeholder="Введите ваше имя"
                  />
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
                    <Mail size={16} />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData({...editData, email: e.target.value})}
                    className="h-12 rounded-2xl border-2 border-primary/20 focus:border-primary transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                
                <div className="space-y-3">
                  <Label htmlFor="phone" className="text-sm font-medium flex items-center gap-2">
                    <Phone size={16} />
                    Телефон
                  </Label>
                  <Input
                    id="phone"
                    value={editData.phone}
                    onChange={(e) => setEditData({...editData, phone: e.target.value})}
                    className="h-12 rounded-2xl border-2 border-primary/20 focus:border-primary transition-colors"
                    placeholder="+7 (___) ___-____"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Info Cards */}
          {!isEditing ? (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-6 border border-primary/10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                    <User className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Имя</p>
                    <p className="text-foreground font-semibold text-lg">{userData.name}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-6 border border-primary/10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                    <Mail className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-foreground font-semibold text-lg">{userData.email}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl p-6 border border-primary/10">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                    <Phone className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Телефон</p>
                    <p className="text-foreground font-semibold text-lg">{userData.phone}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex gap-3 pt-4">
              <Button 
                onClick={handleSave}
                className="flex-1 h-12 rounded-2xl bg-primary hover:bg-primary/90 shadow-lg"
              >
                <Save className="mr-2" size={18} />
                Сохранить изменения
              </Button>
              <Button 
                onClick={handleCancel}
                variant="outline" 
                className="h-12 rounded-2xl border-2"
              >
                <X className="mr-2" size={18} />
                Отмена
              </Button>
            </div>
          )}

          {/* Edit Button */}
          {!isEditing && (
            <div className="mt-6">
              <Button 
                onClick={() => setIsEditing(true)}
                variant="outline" 
                className="w-full h-12 rounded-2xl border-2 border-primary/30 hover:border-primary hover:bg-primary/5 transition-all"
              >
                <Edit className="mr-2" size={18} />
                Редактировать профиль
              </Button>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-card rounded-3xl p-2 border border-border">
          <button
            onClick={() => navigate("/favorites")}
            className="w-full p-5 text-left hover:bg-muted/50 rounded-2xl transition-colors flex justify-between items-center group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-200 transition-colors">
                <span className="text-red-600 text-lg">❤️</span>
              </div>
              <div>
                <p className="text-foreground font-semibold">Избранное</p>
                <p className="text-muted-foreground text-sm">12 растений</p>
              </div>
            </div>
            <div className="text-muted-foreground group-hover:text-foreground transition-colors">
              →
            </div>
          </button>
          
          <div className="h-px bg-border mx-3" />
          
          <button
            onClick={() => navigate("/orders")}
            className="w-full p-5 text-left hover:bg-muted/50 rounded-2xl transition-colors flex justify-between items-center group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                <span className="text-blue-600 text-lg">📦</span>
              </div>
              <div>
                <p className="text-foreground font-semibold">Мои заказы</p>
                <p className="text-muted-foreground text-sm">5 завершенных</p>
              </div>
            </div>
            <div className="text-muted-foreground group-hover:text-foreground transition-colors">
              →
            </div>
          </button>
          
          <div className="h-px bg-border mx-3" />
          
          <button
            onClick={() => navigate("/quiz")}
            className="w-full p-5 text-left hover:bg-muted/50 rounded-2xl transition-colors flex justify-between items-center group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-200 transition-colors">
                <span className="text-green-600 text-lg">🌿</span>
              </div>
              <div>
                <p className="text-foreground font-semibold">Подбор растений</p>
                <p className="text-muted-foreground text-sm">Пройти тест</p>
              </div>
            </div>
            <div className="text-muted-foreground group-hover:text-foreground transition-colors">
              →
            </div>
          </button>
        </div>

        {/* Logout */}
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full h-14 rounded-2xl border-2 border-destructive/30 text-destructive hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-all shadow-sm"
        >
          <LogOut className="mr-3" size={20} />
          Выйти из аккаунта
        </Button>

        {/* Stats */}
        <div className="bg-card rounded-3xl p-6 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Ваша активность</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-primary/5 rounded-2xl">
              <p className="text-2xl font-bold text-primary">12</p>
              <p className="text-sm text-muted-foreground">Растений</p>
            </div>
            <div className="text-center p-4 bg-primary/5 rounded-2xl">
              <p className="text-2xl font-bold text-primary">5</p>
              <p className="text-sm text-muted-foreground">Заказов</p>
            </div>
            <div className="text-center p-4 bg-primary/5 rounded-2xl">
              <p className="text-2xl font-bold text-primary">8</p>
              <p className="text-sm text-muted-foreground">В избранном</p>
            </div>
            <div className="text-center p-4 bg-primary/5 rounded-2xl">
              <p className="text-2xl font-bold text-primary">2</p>
              <p className="text-sm text-muted-foreground">Года с нами</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;