var SOM_TIRO = new Audio();
SOM_TIRO.src = 'snd/tiro.mp3';
SOM_TIRO.volume = 0.1; // MUDAR
SOM_TIRO.load();

function Tiro(context, imagem, nave) {
   this.context = context;
   this.nave = nave;
   this.imagem = imagem;
   this.spritesheet = new Spritesheet(context, imagem, 1, 2);
   this.spritesheet.intervalo = 60;
   
   // Posicionar o tiro no bico da nave
   this.largura = 3;
   this.altura = 10;   
   this.x = nave.x + 16;  // 36 / 2
   this.y = nave.y - this.altura;
   this.velocidade = 400;
   
   SOM_TIRO.currentTime = 0.0;
   SOM_TIRO.play();
}
Tiro.prototype = {
   atualizar: function() {
      this.y -= this.velocidade * this.animacao.decorrido / 1000;
      
      // Excluir o tiro quando sumir da tela
      if (this.y < -this.altura) {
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
         {x: this.x+11, y: this.y, largura: this.largura+5, altura: 32}
      ]

      // var ctx = this.context;
      // for (var i in rets) {
      //    ctx.save();
      //    ctx.strokeStyle = 'yellow';
      //    ctx.strokeRect(rets[i].x, rets[i].y, rets[i].largura, rets[i].altura);
      //    ctx.restore();
      // }
      return rets
   },
   colidiuCom: function(outro) {
   
   }
}
