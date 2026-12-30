import sys
F=sys.argv[1]; s=open(F,encoding='utf-8').read(); a=".map((c) => c.text).join('\\n') };"
if 'N209' not in s:
    assert s.count(a)==1,s.count(a)
    s=s.replace(a,a[:-3]+", usage: j.usage ? { input_tokens: j.usage.input_tokens || 0, output_tokens: j.usage.output_tokens || 0 } : null }; /* N209 */")
    open(F,'w',encoding='utf-8').write(s)
print('PARCHE N209 OK')
