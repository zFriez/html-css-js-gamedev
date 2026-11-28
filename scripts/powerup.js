var SOM_POWERUP = new Audio();
SOM_POWERUP.src = 'snd/powerup.wav';
SOM_POWERUP.volume = 1.0; // MUDAR
SOM_POWERUP.load();

function Powerup(context, imagem) {
   this.context = context;
   this.imagem = imagem;
   this.spritesheet = new Spritesheet(context, imagem, 1, 4);
   this.spritesheet.intervalo = 75;
   this.x = 0;
   this.y = 0;
   this.velocidade = 0;
   this.powerupDuracao = 15;
   this.animando = false;

   SOM_POWERUP.currentTime = 0.0;
}

Powerup.prototype = {
   atualizar: function() {
      this.y += this.velocidade * this.animacao.decorrido / 1000;
      
      if (this.y > this.context.canvas.height) {
         this.animacao.excluirSprite(this);
         this.colisor.excluirSprite(this);
      }
   },
   desenhar: function() {
      this.spritesheet.desenhar(this.x, this.y);
      this.spritesheet.proximoQuadro();
   },
   retangulosColisao: function() {
      var rets =
      [
         {x: this.x + 16, y: this.y + 16, largura: 32, altura: 32}
      ]
      // Desenhando os retângulos para visualização
      /*      
      var ctx = this.context;
      for (var i in rets) {
         ctx.save();
         ctx.strokeStyle = 'yellow';
         ctx.strokeRect(rets[i].x, rets[i].y, rets[i].largura, 
                        rets[i].altura);
         ctx.restore();
      }
      */
      return rets;
   },
   colidiuCom: function(outro) {
      if (outro instanceof Nave) {
         SOM_POWERUP.play();
         this.animacao.excluirSprite(this);
         this.colisor.excluirSprite(this);

         outro.disparoDuplo = true;
         var duracao = this.powerupDuracao * 1000;
         setTimeout(function() {
            outro.disparoDuplo = false;
         }, duracao);     
      }
   }
}