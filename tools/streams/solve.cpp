// items: kind w h yt  own band tol ; optional edges
#include <bits/stdc++.h>
using namespace std;
struct It{int k;double w,h,yt,ylo,yhi;int own,band;double u,y;};
static mt19937_64 R(7);static double WL=70;double rnd(){return uniform_real_distribution<double>(0,1)(R);}
int main(int c,char**v){int n,B,mode;cin>>mode>>n>>B;if(c>1)WL=atof(v[1]);int RD=c>2?atoi(v[2]):0;vector<It>I(n);for(auto&i:I)cin>>i.k>>i.w>>i.h>>i.yt>>i.ylo>>i.yhi>>i.own>>i.band>>i.u>>i.y;
 int G=0;double st=1;vector<vector<double>>LE,RE;if(mode==2){cin>>G>>st;LE.assign(B,vector<double>(G));RE=LE;for(int b=0;b<B;b++){for(auto&x:LE[b])cin>>x;for(auto&x:RE[b])cin>>x;}}
 auto ed=[&](vector<double>&a,double y){double t=y/st;int i=max(0,min(G-2,(int)t));t=max(0.,min(1.,t-i));return a[i]*(1-t)+a[i+1]*t;};
 vector<vector<int>>nb(n);for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(i!=j&&(mode==2||I[i].band==I[j].band)&&abs(I[i].yt-I[j].yt)<900)nb[i].push_back(j);
 auto cost=[&](int i){It&a=I[i];double s=0;
  if(a.k<2){double d=(a.y-a.yt)/(a.k==0?7.:9.);s+=d*d*1.2;}
  else if(a.k==2){It&o=I[a.own];double gx=max(0.,abs(a.u-o.u)-(a.w+o.w)/2),gy=max(0.,abs(a.y-o.y)-(a.h+o.h)/2);double g=hypot(gx,gy);s+=g*.5+max(0.,g-14)*1.2;}
  else{s+=.035*(a.y-a.ylo)+.03*(mode==1?abs(a.u):0);}
  if(a.y<a.ylo)s+=(a.ylo-a.y)*3;if(a.y>a.yhi)s+=(a.y-a.yhi)*3;if(a.y-a.h/2<5)s+=(5-a.y+a.h/2)*6;
  if(mode==1){double e=abs(a.u)+a.w/2;s+=.16*e+pow(max(0.,e-WL)/22,2);}
  else{for(double f:{-.5,0.,.5}){double y=a.y+f*a.h,l=ed(LE[a.band],y)+7,r=ed(RE[a.band],y)-7;s+=max(0.,l-(a.u-a.w/2))*2.6+max(0.,a.u+a.w/2-r)*2.6;}
   double m=(ed(LE[a.band],a.y)+ed(RE[a.band],a.y))/2;s+=.01*abs(a.u-m);}
  for(int j:nb[i]){It&b=I[j];double mx=9,my=a.k==3||b.k==3?7:3;double ox=(a.w+b.w)/2+mx-abs(a.u-b.u),oy=(a.h+b.h)/2+my-abs(a.y-b.y);if(ox>0&&oy>0)s+=(mode==1?6:14)+3*min(ox,oy*1.6);
   if(a.k<2&&b.k<2&&a.band==b.band&&abs(a.y-b.y)<95){double d=abs(a.u-b.u);if(d<34)s+=(34-d)*.13;}
   if(a.k==2&&b.k<2&&a.own!=j){It&o=I[a.own];double g1=hypot(max(0.,abs(a.u-o.u)-(a.w+o.w)/2),max(0.,abs(a.y-o.y)-(a.h+o.h)/2)),g2=hypot(max(0.,abs(a.u-b.u)-(a.w+b.w)/2),max(0.,abs(a.y-b.y)-(a.h+b.h)/2));if(g2<g1+4)s+=(g1+4-g2)*.35;}}
  return s;};
 vector<vector<int>>pic(n);for(int i=0;i<n;i++)if(I[i].k==2)pic[I[i].own].push_back(i);
 auto tot=[&]{double s=0;for(int i=0;i<n;i++)s+=cost(i);return s;};
 double best=1e18;vector<It>BI=I,S0=I;int runs=mode==1?8:RD?2:3;long N=(mode==1?26000L:RD?24000L:50000L)*n;
 for(int r=0;r<runs;r++){I=S0;if(mode==1)for(auto&i:I)i.u=(rnd()-.5)*120;double T0=mode==1?30:RD?4:12;
  for(long t=0;t<N;t++){double T=T0*pow(.05/T0,(double)t/N);int i=rnd()*n;It o=I[i];vector<pair<int,It>>sv;double sc=2+(RD?22:60)*(1-(double)t/N);double q=rnd();
   auto loc=[&](){double s=cost(i);for(int j:pic[i])s+=cost(j);return s;};
   double du=0,dy=0;double c0=loc();for(int j:pic[i])sv.push_back({j,I[j]});
   if(q<.55)du=(rnd()-.5)*sc*2;else if(q<.9)dy=(rnd()-.5)*sc*(I[i].k>=2?2:.5);else if(I[i].k==2){It&w=I[I[i].own];int sd=rnd()*4;du=(sd==0?w.u-(w.w+I[i].w)/2-10:sd==1?w.u+(w.w+I[i].w)/2+10:w.u+(rnd()-.5)*w.w)-I[i].u;dy=(sd==2?w.y-(w.h+I[i].h)/2-4:sd==3?w.y+(w.h+I[i].h)/2+4:w.y+(rnd()-.5)*w.h)-I[i].y;}else if(I[i].k==3){dy=I[i].ylo+rnd()*(I[i].yhi-I[i].ylo)-I[i].y;}else du=-2*I[i].u*(mode==1);
   I[i].u+=du;I[i].y+=dy;if(I[i].k<2&&rnd()<.7)for(int j:pic[i]){I[j].u+=du;I[j].y+=dy;}
   double c1=loc();
   // pair terms are symmetric for overlap, so the neighbours' share is the same change again
   if(c1>c0&&rnd()>exp((c0-c1)/T)){I[i]=o;for(auto&p:sv)I[p.first]=p.second;}}
  double s=tot();if(s<best){best=s;BI=I;}}
 cerr<<"cost "<<best<<"\n";for(auto&i:BI)printf("%.1f %.1f\n",i.u,i.y);}
