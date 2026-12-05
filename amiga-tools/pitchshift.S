;
;	Pitchshiftv1.1		Russetull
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
	clr.l	d7
	lea	$dff000,a0
	move	#64,$c8(a0)
	move	#1,$c6(a0)
	move	#1,$b8(a0)
	move	#1,$b6(a0)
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
	move.b	d0,$ca(a0)
	move.b	d0,$cb(a0)
	add	#$80,d1
	and	#$ff,d1
	asr.b	#2,d1
	move.b	d1,$ba(a0)
	move.b	d1,$bb(a0)
	move	#$0300,$9c(a0)
	rts
process:
	asl	#7,d0
	move.l	point1,d1
v1:	add.l	#$20000,d1
	move.l	d1,point1
	swap	d1
	and	#$1fe,d1
	move.l	point2,d2
v2:	add.l	#$20000,d2
	move.l	d2,point2
	swap	d2
	and	#$1fe,d2
	lea	table,a1
	move	(a1,d1),d3
	move	d0,(a1,d2)
	sub	d0,d4
	sub	d3,d5
	move	d0,d6
	move	d3,d7
	cmp	d6,d7
	bra	okay
	cmp	d4,d5
	bne	okay
	move.l	point1,point2
okay:	move	d0,d4
	move	d3,d5
	move	d3,d0
	rts
point1:	dc.l	0
point2:	dc.l	0
table:	blk.w	$1000,0
newint:	bsr	prg
	move.l	oldint,j+2
j:	jmp	$000000
prg:	cmp.b	#$5f,$bfec01
	bne	j1
	move.l	#$20000,v1+2
	move.l	#$20000,v2+2
	rts
j1:	cmp.b	#$5d,$bfec01
	bne	j2
	move.l	#$18000,v1+2
	move.l	#$20000,v2+2
	rts
j2:	cmp.b	#$5b,$bfec01
	bne	j3
	move.l	#$20000,v1+2
	move.l	#$18000,v2+2
j3:	rts
