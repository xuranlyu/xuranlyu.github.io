// Reads edges.txt and writes reach.tsv: for every declaration the number of declarations it rests on
// (itself included), its level, and the next step of the longest way down.
// gcc -O3 -march=native -fopenmp count.c -o count && ./count
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <omp.h>
#define WORDS 16
typedef unsigned long long u64;
int n; int *off,*to; int *comp,*ord; 
int main(){
  FILE*f=fopen("edges.txt","r"); size_t cap=1<<26,m=0; to=malloc(cap*4); off=malloc(4*2000000); size_t L=0;char*line=0; n=0; ssize_t r;
  while((r=getline(&line,&L,f))>=0){off[n]=m;char*p=line,*q;for(;;){long v=strtol(p,&q,10);if(q==p)break;p=q;if(v!=n){if(m==cap){cap*=2;to=realloc(to,cap*4);}to[m++]=v;}}n++;}
  off[n]=m; fprintf(stderr,"nodes %d edges %zu\n",n,m);
  // Tarjan, iterative
  int*idx=malloc(4*n),*low=malloc(4*n),*st=malloc(4*n),*pos=malloc(4*n),*cs=malloc(4*n);char*on=calloc(n,1);comp=malloc(4*n);memset(idx,-1,4*n);int c=0,k=0,sp=0,cp=0;
  for(int s=0;s<n;s++)if(idx[s]<0){cs[cp++]=s;idx[s]=low[s]=k++;st[sp++]=s;on[s]=1;pos[s]=off[s];
    while(cp){int v=cs[cp-1];if(pos[v]<off[v+1]){int w=to[pos[v]++];if(idx[w]<0){idx[w]=low[w]=k++;st[sp++]=w;on[w]=1;pos[w]=off[w];cs[cp++]=w;}else if(on[w]&&idx[w]<low[v])low[v]=idx[w];}
      else{cp--;if(cp&&low[v]<low[cs[cp-1]])low[cs[cp-1]]=low[v];if(low[v]==idx[v]){int w;do{w=st[--sp];on[w]=0;comp[w]=c;}while(w!=v);c++;}}}}
  fprintf(stderr,"components %d\n",c);
  // component graph, children come first in the numbering
  int*cn=calloc(c+1,4),*mem=malloc(4*n);for(int v=0;v<n;v++)cn[comp[v]+1]++;for(int i=0;i<c;i++)cn[i+1]+=cn[i];int*fill=malloc(4*c);memcpy(fill,cn,4*c);for(int v=0;v<n;v++)mem[fill[comp[v]]++]=v;
  int*co=malloc(4*(c+1)),*ct=malloc(4*(m+1)),*mark=malloc(4*c);memset(mark,-1,4*c);size_t e=0;int*lev=calloc(c,4),*nx=malloc(4*c);memset(nx,-1,4*c);
  for(int i=0;i<c;i++){co[i]=e;for(int a=cn[i];a<cn[i+1];a++){int v=mem[a];for(int j=off[v];j<off[v+1];j++){int d=comp[to[j]];if(d==i)continue;if(lev[d]+1>lev[i]){lev[i]=lev[d]+1;nx[i]=to[j];}if(mark[d]!=i){mark[d]=i;ct[e++]=d;}}}}co[c]=e;fprintf(stderr,"component edges %zu\n",e);
  int*tot=calloc(c,4); int ch=64*WORDS, blocks=(c+ch-1)/ch;
  #pragma omp parallel
  { u64*R=malloc((size_t)c*WORDS*8); int*T=calloc(c,4);
    #pragma omp for schedule(dynamic,4)
    for(int b=0;b<blocks;b++){int a=b*ch; 
      for(int i=a;i<c;i++){u64*x=R+(size_t)i*WORDS;memset(x,0,WORDS*8);if(i<a+ch)x[(i-a)>>6]|=1ull<<((i-a)&63);for(int j=co[i];j<co[i+1];j++){int d=ct[j];if(d<a)continue;u64*y=R+(size_t)d*WORDS;for(int w=0;w<WORDS;w++)x[w]|=y[w];}
        if(1){int s=0; for(int w=0;w<WORDS;w++){u64 z=x[w]; if(!z)continue; s+=__builtin_popcountll(z);} T[i]+=s;}
      }}
    #pragma omp critical
    for(int i=0;i<c;i++)tot[i]+=T[i];
  }
  // a component of several declarations counts with all of them: correct by weights of non-trivial components
  int big=0;for(int i=0;i<c;i++)if(cn[i+1]-cn[i]>1)big++;fprintf(stderr,"components with more than one member %d\n",big);
  int nb=0,*bi=malloc(4*big);for(int i=0;i<c;i++)if(cn[i+1]-cn[i]>1)bi[nb++]=i; int*bid=malloc(4*c);memset(bid,-1,4*c);for(int i=0;i<nb;i++)bid[bi[i]]=i;
  u64*R=malloc((size_t)c*WORDS*8);for(int s=0;s<nb;s+=ch){memset(R,0,(size_t)c*WORDS*8);for(int i=0;i<c;i++){u64*x=R+(size_t)i*WORDS;if(bid[i]>=s&&bid[i]<s+ch)x[(bid[i]-s)>>6]|=1ull<<((bid[i]-s)&63);for(int j=co[i];j<co[i+1];j++){u64*y=R+(size_t)ct[j]*WORDS;for(int w=0;w<WORDS;w++)x[w]|=y[w];}
      for(int w=0;w<WORDS;w++){u64 z=x[w];while(z){int q=s+w*64+__builtin_ctzll(z);z&=z-1;tot[i]+=cn[bi[q]+1]-cn[bi[q]]-1;}}}}
  f=fopen("reach.tsv","w");for(int v=0;v<n;v++)fprintf(f,"%d\t%d\t%d\n",tot[comp[v]],lev[comp[v]],nx[comp[v]]);fclose(f);
}
