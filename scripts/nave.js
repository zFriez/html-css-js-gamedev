function Nave(context, teclado, imagem, imgExplosao, imgTiro) {
   this.context = context;
   this.teclado = teclado;
   this.imagem = imagem;
   this.x = 0;
   this.y = 0;
   this.velocidade = 0;
   this.spritesheet = new Spritesheet(context, imagem, 1, 3);
   this.spritesheet.linha = 0;
   this.spritesheet.intervalo = 100;
   this.imgExplosao = imgExplosao;
   this.imgTiro = imgTiro;
   this.acabaramVidas = null;
   this.disparoDuplo = false;
   this.vidasExtras = 3;
}
Nave.prototype = {
   atualizar: function() {
      var incremento = this.velocidade * this.animacao.decorrido / 1000;
      
      if (this.teclado.pressionada(SETA_ESQUERDA) && this.x > 0) {
         this.x -= incremento;
      }
         
      if (this.teclado.pressionada(SETA_DIREITA) && this.x < this.context.canvas.width - 36) {
         this.x += incremento;
      }
         
      if (this.teclado.pressionada(SETA_ACIMA) && this.y > 0) {
         this.y -= incremento;
      }
         
      if (this.teclado.pressionada(SETA_ABAIXO) && this.y < this.context.canvas.height - 48) {
         this.y += incremento;
      }
   },
   desenhar: function() {
      if (this.teclado.pressionada(SETA_ESQUERDA)) {
         this.spritesheet.coluna = 1;
      } else if (this.teclado.pressionada(SETA_DIREITA)) {
         this.spritesheet.coluna = 2;
      } else {
         this.spritesheet.coluna = 0;      
      }
      
      this.spritesheet.desenhar(this.x, this.y);
      this.spritesheet.proximoQuadro();
   },
   atirar: function() {
      if (this.disparoDuplo) {
         var t1 = new Tiro(this.context, this.imgTiro, this);
         t1.x = t1.x - 8;
         var t2 = new Tiro(this.context, this.imgTiro, this);
         t2.x = t2.x + 8;

         this.animacao.novoSprite(t1);
         this.animacao.novoSprite(t2);
         this.colisor.novoSprite(t1);
         this.colisor.novoSprite(t2);
      } else {
         var t = new Tiro(this.context, this.imgTiro, this);
         this.animacao.novoSprite(t);
         this.colisor.novoSprite(t);
      }
   },
   retangulosColisao: function() {
      // Estes valores vão sendo ajustados aos poucos
      var rets = 
      [ 
         {x: this.x+28, y: this.y+12, largura: 9, altura: 32},
         {x: this.x+6, y: this.y+28, largura: 22, altura: 18},
         {x: this.x+36, y: this.y+28, largura: 22, altura: 18},
      ];
          
      // Desenhando os retângulos para visualização
      // var ctx = this.context;
      
      // for (var i in rets) {
      //    ctx.save();
      //    ctx.strokeStyle = 'yellow';
      //    ctx.strokeRect(rets[i].x, rets[i].y, rets[i].largura, 
      //                   rets[i].altura);
      //    ctx.restore();
      // }
      
      return rets;
   },
   colidiuCom: function(outro) {
      // Se colidiu com um Ovni...
      if (outro instanceof Ovni) {
         this.animacao.excluirSprite(this);
         this.animacao.excluirSprite(outro);
         this.colisor.excluirSprite(this);
         this.colisor.excluirSprite(outro);
         
         var exp1 = new Explosao(this.context, this.imgExplosao, this.x, this.y);
         var exp2 = new Explosao(this.context, this.imgExplosao, outro.x, outro.y);
         
         this.animacao.novoSprite(exp1);
         this.animacao.novoSprite(exp2);
         
         var nave = this;
         exp1.fimDaExplosao = function() {
            nave.vidasExtras--;
            
            if (nave.vidasExtras < 0) {
               if (nave.acabaramVidas) {
                  nave.acabaramVidas();
               }
            } else {
               // Recolocar a nave no engine
               nave.colisor.novoSprite(nave);
               nave.animacao.novoSprite(nave);
               nave.posicionar();
            }
         }
      }
   },
   posicionar: function() {
      var canvas = this.context.canvas;
      this.x = canvas.width / 2 - 18;  // 36 / 2
      this.y = canvas.height - 48;
   }
}
