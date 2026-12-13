// Mock auth service with registration persistence
// Without register, login is denied. Login checks against localStorage `ex_users`.
// Ready for Java REST replacement: swap internals to axios calls to /api/auth/*
// Passwords are stored plain in mock for demo; real backend uses PBKDF2-SHA512 100k + salt:hash (see Electronic-X-master/register.vb & login.vb)

const LS_USER = 'ex_user';
const LS_USERS = 'ex_users';

function persist(user){ localStorage.setItem(LS_USER, JSON.stringify(user)); }
function readUser(){ try{ return JSON.parse(localStorage.getItem(LS_USER)||'null'); }catch{ return null; } }
function readUsers(){ try{ return JSON.parse(localStorage.getItem(LS_USERS)||'[]'); }catch{ return []; } }
function writeUsers(arr){ localStorage.setItem(LS_USERS, JSON.stringify(arr)); }

function normalizeEmail(e){ return (e||'').trim().toLowerCase(); }

export const authService = {
  getCurrentUser(){ return readUser(); },
  getAllUsers(){ return readUsers(); },
  _seedAdminIfMissing(){
    // ensure admin exists as registered user for demo consistency (optional)
    const users = readUsers();
    const hasAdmin = users.some(u=> normalizeEmail(u.email)==='admin@electronicx.com');
    if(!hasAdmin){
      // do not auto-add admin to users list; login handles hardcoded admin separately
    }
  },
  async login({ email, password }){
    await new Promise(r=> setTimeout(r, 600));
    const em = normalizeEmail(email);
    if(!em || !password) throw new Error('Please enter email and password.');
    if(password.length < 6) throw new Error('Password must be at least 6 characters.');
    // hardcoded admin always works
    if(em==='admin@electronicx.com' && password==='admin123'){
      const u={ id:1, name:'Admin', email:'admin@electronicx.com', role:'admin' };
      persist(u); return u;
    }
    const users = readUsers();
    const found = users.find(u=> normalizeEmail(u.email)===em);
    if(!found){
      throw new Error('No account found with this email. Please register first (Sign Up).');
    }
    if(found.password !== password){
      throw new Error('Invalid password. Please try again.');
    }
    const u={ id: found.id, name: found.name, email: found.email, role: found.role||'user' };
    persist(u); return u;
  },
  async register({ name, email, password }){
    await new Promise(r=> setTimeout(r, 700));
    const em = normalizeEmail(email);
    if(!name || !em || !password) throw new Error('Please fill all required fields.');
    if(!em.includes('@')) throw new Error('Please enter a valid email address.');
    if(password.length < 6) throw new Error('Password must be at least 6 characters.');
    const users = readUsers();
    if(users.some(u=> normalizeEmail(u.email)===em) || em==='admin@electronicx.com'){
      throw new Error('This email is already registered. Please login instead.');
    }
    if(em==='taken@example.com') throw new Error('This email is already registered.');
    const u={ id: Date.now(), name: name.trim(), email: em, password, role:'user' };
    users.push(u);
    writeUsers(users);
    // auto-login after register
    const session={ id: u.id, name: u.name, email: u.email, role: u.role };
    persist(session); return session;
  },
  logout(){
    localStorage.removeItem(LS_USER);
  },
  // helper for guards
  isAuthenticated(){ return !!readUser(); },
  requireAuth(){
    const u=readUser();
    if(!u) throw new Error('Please login to continue.');
    return u;
  }
};
