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
	move	d0,d1
	asr	#8,d0
	move.b	d0,$ba(a0)
	move.b	d0,$bb(a0)
	add	#$80,d1
	and	#$ff,d1
	asr.b	#2,d1
	move.b	d1,$ca(a0)
	move.b	d1,$cb(a0)
	move	#$0300,$9c(a0)
	rts
process:
	move	d5,d4
	move	d6,d5
	move	d0,d6
	move	d4,d1
	move	d5,d2
	move	d6,d3
	asr	#2,d1
	asr	#1,d2
	asr	#2,d3
	add	d1,d2
	add	d2,d3
	tst	flag
	beq	ignore
	sub	d7,d3
	move	d0,d7
	move	d3,d0
	asl	#8,d0
	rts
ignore:	move	d0,d7
	move	d3,d0
	asl	#8,d0
	rts
buff:	blk.w	$100,0
flag:	dc.w	0
newint:	bsr	prg
	move.l	oldint,j+2
j:	jmp	$000000
prg:	cmp.b	#$5f,$bfec01
	bne	j1
	move	#0,flag
	rts
j1:	cmp.b	#$5d,$bfec01
	bne	j2
	move	#1,flag
j2:	rts
