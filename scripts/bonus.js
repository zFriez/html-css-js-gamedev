var SOM_BONUS = new Audio();
SOM_BONUS.src = 'snd/bonus.wav';
SOM_BONUS.volume = 1.0; // MUDAR
SOM_BONUS.load();

function Bonus(context, imagem) {
   this.context = context;
   this.imagem = imagem;
   this.spritesheet = new Spritesheet(context, imagem, 1, 4);
   this.spritesheet.intervalo = 60;
   this.x = 0;
   this.y = 0;
   this.velocidade = 0;
   this.animando = false;

   SOM_BONUS.currentTime = 0.0;
}

Bonus.prototype = {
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
      if (outro instanceof Nave) {
         SOM_BONUS.play();
         this.animacao.excluirSprite(this);
         this.colisor.excluirSprite(this);
      }
   }
}