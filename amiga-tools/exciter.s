;
;	ReverbV1.0	(C) Digitizum Projects
;

a:	bsr	init
loop:	bsr	input
	bsr	process
	bsr	output
	bsr	check
	bne	loop
	bsr	reset
	rts
;
init:
	bset	#1,$bfe001
	clr.l	d7
	lea	$dff000,a0
	move	#64,$b8(a0)
	move	#1,$b6(a0)
	move	#0,$c8(a0)
	move	#1,$c6(a0)
	bset	#1,$bfd100
	move	#$0200,$96(a0)
	move	#$0020,$9a(a0)
	move	#$0300,$9c(a0)
	move.l	$68,oldint
	move.l	#newint,$68
	lea	delay,a4
	clr	d7
	rts
oldint:	dc.l	0
reset:
	bclr	#1,$bfd100
	move	#$8200,$96(a0)
	move	#$8020,$9a(a0)
	move.l	oldint,$68
	rts
check:
	btst	#6,$bfe001
	rts
input:
	move.b	$bfe101,d0
	sub.b	#$80,d0
	ext	d0
	rts
output:
	move.b	d0,$ba(a0)
	move.b	d0,$bb(a0)
	move	#$300,$9c(a0)
	rts
process:
	move	d3,d2
	move	d4,d3
	move	d5,d4
	move	d6,d5
	move	d0,d6
	add	d6,d2
	asr	#1,d2
	add	d3,d2
	add	d4,d2
	add	d5,d2
	asr	#2,d2
	move	d2,(a4,d7)
	addq.b	#2,d7
	sub	d4,d2
	move	(a4,d7),d0
	add	d2,d0
	add	d2,d0
	add	d2,d0
ad:	move	d0,d0
	asr	#1,d0
	rts
delay:	blk.b	$1000,0
pnt:	dc.w	0
newint:	bsr	prg
	move.l	oldint,j+2
j:	jmp	$000000
prg:	cmp.b	#$5f,$bfec01
	bne	j1
	move	#$3004,ad
	rts
j1:	cmp.b	#$5d,$bfec01
	bne	j2
	move	#$3000,ad
j2:	rts
