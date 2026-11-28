var SOM_VIDA = new Audio();
SOM_VIDA.src = 'snd/vida.wav';
SOM_VIDA.volume = 1.0; // MUDAR
SOM_VIDA.load();

function Vida(context, imagem) {
   this.context = context;
   this.imagem = imagem;
   this.x = 0;
   this.y = 0;
   this.velocidade = 0;
   this.animando = false;

   SOM_VIDA.currentTime = 0.0;
}

Vida.prototype = {
   atualizar: function() {
      this.y += this.velocidade * this.animacao.decorrido / 1000;
      
      if (this.y > this.context.canvas.height) {
         this.animacao.excluirSprite(this);
         this.colisor.excluirSprite(this);
      }
   },
   desenhar: function() {
      var ctx = this.context;
      var img = this.imagem;
      ctx.drawImage(img, this.x, this.y, img.width, img.height);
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
         if (outro.vidasExtras < 3 && outro.vidasExtras >= 0) {
            SOM_VIDA.play();
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
            outro.vidasExtras++;
         }
      }
   }
}