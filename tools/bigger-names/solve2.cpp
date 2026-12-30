// solve2 in seed iters : boxes made of several rectangles, kept in their stream and age, off lines and mountains, near their date and their neighbours
#include <bits/stdc++.h>
using namespace std; typedef float F;
struct R4{F a,b,c,d;};
struct It{int kind,s,mv;F x,y,x0,y0,wy,wx;vector<R4>r;int fl[3];F lw;R4 bb;};
struct Sp{int o;F tx,ty,w,g;};struct Ln{int own;F off,x,y;};struct St{F y0,step;vector<F>a,b;};
vector<It>I;vector<vector<Sp>>Sg;vector<Ln>L;vector<St>S;vector<F>fd[3];int FW,FH;const F FQ=10;
F sd(int f,F x,F y){int a=(int)(x/FQ),b=(int)(y/FQ);a=max(0,min(FW-1,a));b=max(0,min(FH-1,b));return fd[f][b*FW+a];}
const F MX[5][5]={{13,9,7,6,7},{9,10,7,7,6},{7,7,5,4,5},{6,7,4,5,4},{7,6,5,4,3}},MY[5][5]={{5,4,4,3,5},{4,5,4,3,3},{4,4,4,3,4},{3,3,3,1.8,3},{5,3,4,3,2}};
// kinds: 0 name 1 label 2 picture 3 small name 4 fixed thing
F pr(const It&p,const It&q){F gx=MX[p.kind][q.kind],gy=MY[p.kind][q.kind];F dx=q.x-p.x,dy=q.y-p.y;
 if(p.bb.c+gx<=dx+q.bb.a||dx+q.bb.c+gx<=p.bb.a||p.bb.d+gy<=dy+q.bb.b||dy+q.bb.d+gy<=p.bb.b)return 0;F e=0;
 for(auto&u:p.r)for(auto&v:q.r){F ox=min(u.c,dx+v.c)-max(u.a,dx+v.a)+gx;if(ox<=0)continue;F oy=min(u.d,dy+v.d)-max(u.b,dy+v.b)+gy;if(oy<=0)continue;F d=min(ox*.6f,oy);F z=d*.9f+((ox>gx&&oy>gy)?6.f:0.f);if(p.kind==2||q.kind==2)e+=z;else e=max(e,z);}return e;}
F outs(const It&t){if(t.s<0||t.kind==4)return 0;const St&s=S[t.s];F o=0;for(auto&r:t.r){F m=0;for(int i=0;i<3;i++){F y=t.y+r.b+(r.d-r.b)*i/2;int k=(int)floor((y-s.y0)/s.step+.5f);if(k<0||k>=(int)s.a.size()){m=max(m,(F)50);continue;}F g=t.kind==3?3:t.kind==2?2:6;m=max(m,max((F)0,s.a[k]+g-(t.x+r.a))+max((F)0,t.x+r.c-s.b[k]+g));}o=max(o,m);}return o;}
F fields(const It&t){F e=0;for(int f=0;f<3;f++){int w=t.fl[f];if(!w)continue;for(auto&r:t.r)for(int i=0;i<3;i++)for(int j=0;j<2;j++){F x=t.x+r.a+(r.c-r.a)*i/2,y=t.y+(j?r.d:r.b);F v=sd(f,x,y)*w;if(v<4)e=max(e,min((F)60,4-v));}}return e;}
F LATE=0;
F axial(const It&t){if(t.kind==4)return 0;F e=0;if(LATE>0){if(t.y+t.bb.d>LATE)e+=t.y+t.bb.d-LATE;if(t.y+t.bb.b<9)e+=9-t.y-t.bb.b;return e;}if(t.y+t.bb.d>4300)e+=t.y+t.bb.d-4300;if(t.y+t.bb.b<3)e+=3-t.y-t.bb.b;if(t.kind==1)return e;if(t.y0<402)e+=max((F)0,t.y+t.bb.d-399);else e+=max((F)0,405-t.y-t.bb.b);return e;}
F cr(const It&t,int i,const Ln&l){if(l.own==i||t.kind==4||!t.lw)return 0;F y=l.own<0?l.y:I[l.own].y+l.y,x=l.own<0?l.x:I[l.own].x+I[l.own].bb.c+l.off;if(t.x+t.bb.c<x-6)return 0;F e=0;for(auto&r:t.r){if(t.x+r.c<x-6)continue;F a=t.y+r.b-2.5f-y,b=y-(t.y+r.d+2.5f);if(a<0&&b<0)e=max(e,min(-a,-b)*.9f+3);}return e*t.lw;}
int main(int c,char**v){if(getenv("LATE"))LATE=atof(getenv("LATE"));ifstream f(v[1]);int n;f>>n;I.resize(n);for(auto&t:I){int k;f>>t.kind>>t.s>>t.mv>>t.x>>t.y>>t.x0>>t.y0>>t.wy>>t.wx>>t.lw>>t.fl[0]>>t.fl[1]>>t.fl[2]>>k;t.r.resize(k);t.bb={1e9,1e9,-1e9,-1e9};for(auto&r:t.r){f>>r.a>>r.b>>r.c>>r.d;t.bb={min(t.bb.a,r.a),min(t.bb.b,r.b),max(t.bb.c,r.c),max(t.bb.d,r.d)};}}
 int m;f>>m;Sg.resize(n);while(m--){int a,b;F x,y,w,q;f>>a>>b>>x>>y>>w>>q;Sg[a].push_back({b,x,y,w,q});Sg[b].push_back({a,-x,-y,w,q});}
 f>>m;L.resize(m);vector<vector<int>>own(n);for(int i=0;i<m;i++){auto&l=L[i];f>>l.own>>l.off>>l.x>>l.y;if(l.own>=0)own[l.own].push_back(i);}
 f>>m;S.resize(m);for(auto&s:S){int k;f>>s.y0>>s.step>>k;s.a.resize(k);s.b.resize(k);for(int i=0;i<k;i++)f>>s.a[i]>>s.b[i];}
 f>>FW>>FH;for(int q=0;q<3;q++){fd[q].resize(FW*FH);for(auto&z:fd[q])f>>z;}
 mt19937_64 R(atoi(v[2]));long N=atof(v[3]);F T0=c>4?atof(v[4]):7;uniform_real_distribution<F>U(0,1);normal_distribution<F>G(0,1);
 const F C=60;int gx=2840/C+3,gy=4400/C+4;vector<vector<int>>B(gx*gy);vector<array<int,4>>at(n);vector<int>mark(n,0);int mk=0;
 auto span=[&](int i){auto&t=I[i];auto g=[&](F q,int m){return max(0,min(m-1,(int)(q/C)+1));};return array<int,4>{g(t.x+t.bb.a-7,gx),g(t.y+t.bb.b-4,gy),g(t.x+t.bb.c+7,gx),g(t.y+t.bb.d+4,gy)};};
 auto put=[&](int i){at[i]=span(i);for(int y=at[i][1];y<=at[i][3];y++)for(int x=at[i][0];x<=at[i][2];x++)B[y*gx+x].push_back(i);};
 auto cut=[&](int i){for(int y=at[i][1];y<=at[i][3];y++)for(int x=at[i][0];x<=at[i][2];x++){auto&w=B[y*gx+x];auto p=find(w.begin(),w.end(),i);*p=w.back();w.pop_back();}};
 for(int i=0;i<n;i++)put(i);
 auto E=[&](int i){const It&t=I[i];F d=fabs(t.y-t.y0),e=t.wy*(.12f*d+0.0035f*d*d)+t.wx*fabs(t.x-t.x0)*.012f;e+=outs(t)*2.2f+fields(t)*1.1f+axial(t)*1.6f;
  for(auto&s:Sg[i]){const It&o=I[s.o];e+=s.w*(fabs(o.x-t.x-s.tx)*.7f+fabs(o.y-t.y-s.ty));if(s.g){F gx=max(o.x+o.bb.a-t.x-t.bb.c,t.x+t.bb.a-o.x-o.bb.c),gy=max(o.y+o.bb.b-t.y-t.bb.d,t.y+t.bb.b-o.y-o.bb.d);e+=s.g*(max((F)0,gx-6)+max((F)0,gy-4));}}
  for(auto&l:L)e+=cr(t,i,l);if(!own[i].empty())for(int k:own[i])for(int j=0;j<n;j++)if(I[j].y>t.y-120&&I[j].y<t.y+120)e+=cr(I[j],j,L[k]);
  mk++;mark[i]=mk;auto q=span(i);for(int y=q[1];y<=q[3];y++)for(int x=q[0];x<=q[2];x++)for(int j:B[y*gx+x])if(mark[j]!=mk){mark[j]=mk;e+=pr(t,I[j]);}return e;};
 vector<int>mv;for(int i=0;i<n;i++)if(I[i].mv)mv.push_back(i);
 for(long k=0;k<N;k++){F u=(F)k/N,T=T0*pow(.006f/T0*3,u),z=.12f+1.3f*(1-u);int i=mv[R()%mv.size()];It&t=I[i];F ox=t.x,oy=t.y;F r=U(R);
  if(r<.05){int j=mv[R()%mv.size()];It&o=I[j];if(j==i||o.s!=t.s||fabs(o.y-oy)>70||fabs(o.x-ox)>420)continue;F e0=E(i)+E(j);F px=o.x,py=o.y;cut(i);cut(j);t.x=px;t.y=oy+(py-oy)*(U(R)<.5?1:0);o.x=ox;o.y=py+(oy-py)*(t.y==oy?0:1);put(i);put(j);F d=E(i)+E(j)-e0;if(d>0&&U(R)>exp(-d/T)){cut(i);cut(j);t.x=ox;t.y=oy;o.x=px;o.y=py;put(i);put(j);}continue;}
  F e0=E(i);cut(i);
  if(r<.12&&t.kind==2&&Sg[i].size()){auto&s=Sg[i][0];const It&o=I[s.o];int q=R()%4;F ax=(t.bb.c-t.bb.a+o.bb.c-o.bb.a)/2+6,ay=(t.bb.d-t.bb.b+o.bb.d-o.bb.b)/2+5;t.x=o.x+(o.bb.a+o.bb.c)/2-(t.bb.a+t.bb.c)/2+(q==0?-ax:q==1?ax:G(R)*25);t.y=o.y+(o.bb.b+o.bb.d)/2-(t.bb.b+t.bb.d)/2+(q==2?-ay:q==3?ay:G(R)*12);}else if(r<.10){t.x+=G(R)*140*z;t.y+=G(R)*10*z;}else if(r<.25&&Sg[i].size()){auto&s=Sg[i][R()%Sg[i].size()];t.x=I[s.o].x-s.tx+G(R)*3;t.y=I[s.o].y-s.ty+G(R)*3;}else{t.x+=G(R)*18*z;t.y+=G(R)*9*z;}
  put(i);F d=E(i)-e0;if(d>0&&U(R)>exp(-d/T)){cut(i);t.x=ox;t.y=oy;put(i);}}
 for(auto&t:I)printf("%.1f %.1f\n",t.x,t.y);
 F tot=0;for(int i=0;i<n;i++)if(I[i].mv)tot+=E(i);fprintf(stderr,"%.0f\n",tot);}
