// ==================== APP NO CELULAR (ícone na tela inicial) ====================
// Estas marcações ficavam no <head> do index.html; agora são criadas aqui,
// pra o index.html poder ser mínimo. Só têm efeito se os arquivos
// manifest.json e a pasta icons existirem no repositório.
(function(){
  const add = (tag, attrs)=>{ const el = document.createElement(tag); Object.keys(attrs).forEach(k=>el.setAttribute(k, attrs[k])); document.head.appendChild(el); };
  add("link", {rel:"manifest", href:"manifest.json"});
  add("link", {rel:"apple-touch-icon", href:"icons/apple-touch-icon.png"});
  add("meta", {name:"apple-mobile-web-app-capable", content:"yes"});
  add("meta", {name:"mobile-web-app-capable", content:"yes"});
  add("meta", {name:"apple-mobile-web-app-title", content:"Cockpit"});
})();
// ==================== ESTRUTURA DA PÁGINA ====================
// Todo o HTML do painel fica aqui, e não mais no index.html. O index.html
// virou um arquivo mínimo (só carrega o style.css e este script.js), porque
// ele vinha sendo cortado ao ser colado no GitHub e derrubava o painel.
// Para mudar menus, títulos, abas ou o rodapé do menu, edite o texto abaixo.
// (Se o index.html antigo, completo, ainda estiver no ar, este bloco é ignorado.)
if(!document.querySelector(".app")){
  document.body.insertAdjacentHTML("afterbegin", `
<div id="loading-overlay" class="loading-overlay"><div class="loading-box loading-box-anim"><div class="loader-anim"><img class="loader-gif" src="carregando.gif" alt="" width="110" height="142" onerror="this.outerHTML='&lt;span class=&quot;spinner&quot;&gt;&lt;/span&gt;'"><div class="loader-txt">Carregando indicadores…</div></div></div></div>
<div class="app">
  <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
  <div class="sidebar" id="sidebar">
   <div class="sidebar-inner">
    <div class="brand">
      <div class="brand-icon">
        <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAKMGlDQ1BJQ0MgUHJvZmlsZQAAeJydlndUVNcWh8+9d3qhzTAUKUPvvQ0gvTep0kRhmBlgKAMOMzSxIaICEUVEBBVBgiIGjIYisSKKhYBgwR6QIKDEYBRRUXkzslZ05eW9l5ffH2d9a5+99z1n733WugCQvP25vHRYCoA0noAf4uVKj4yKpmP7AQzwAAPMAGCyMjMCQj3DgEg+Hm70TJET+CIIgDd3xCsAN428g+h08P9JmpXBF4jSBInYgs3JZIm4UMSp2YIMsX1GxNT4FDHDKDHzRQcUsbyYExfZ8LPPIjuLmZ3GY4tYfOYMdhpbzD0i3pol5IgY8RdxURaXky3iWyLWTBWmcUX8VhybxmFmAoAiie0CDitJxKYiJvHDQtxEvBQAHCnxK47/igWcHIH4Um7pGbl8bmKSgK7L0qOb2doy6N6c7FSOQGAUxGSlMPlsult6WgaTlwvA4p0/S0ZcW7qoyNZmttbWRubGZl8V6r9u/k2Je7tIr4I/9wyi9X2x/ZVfej0AjFlRbXZ8scXvBaBjMwDy97/YNA8CICnqW/vAV/ehieclSSDIsDMxyc7ONuZyWMbigv6h/+nwN/TV94zF6f4oD92dk8AUpgro4rqx0lPThXx6ZgaTxaEb/XmI/3HgX5/DMISTwOFzeKKIcNGUcXmJonbz2FwBN51H5/L+UxP/YdiftDjXIlEaPgFqrDGQGqAC5Nc+gKIQARJzQLQD/dE3f3w4EL+8CNWJxbn/LOjfs8Jl4iWTm/g5zi0kjM4S8rMW98TPEqABAUgCKlAAKkAD6AIjYA5sgD1wBh7AFwSCMBAFVgEWSAJpgA+yQT7YCIpACdgBdoNqUAsaQBNoASdABzgNLoDL4Dq4AW6DB2AEjIPnYAa8AfMQBGEhMkSBFCBVSAsygMwhBuQIeUD+UAgUBcVBiRAPEkL50CaoBCqHqqE6qAn6HjoFXYCuQoPQPWgUmoJ+h97DCEyCqbAyrA2bwAzYBfaDw+CVcCK8Gs6DC+HtcBVcDx+D2+EL8HX4NjwCP4dnEYAQERqihhghDMQNCUSikQSEj6xDipFKpB5pQbqQXuQmMoJMI+9QGBQFRUcZoexR3qjlKBZqNWodqhRVjTqCakf1oG6iRlEzqE9oMloJbYC2Q/ugI9GJ6Gx0EboS3YhuQ19C30aPo99gMBgaRgdjg/HGRGGSMWswpZj9mFbMecwgZgwzi8ViFbAGWAdsIJaJFWCLsHuxx7DnsEPYcexbHBGnijPHeeKicTxcAa4SdxR3FjeEm8DN46XwWng7fCCejc/Fl+Eb8F34Afw4fp4gTdAhOBDCCMmEjYQqQgvhEuEh4RWRSFQn2hKDiVziBmIV8TjxCnGU+I4kQ9InuZFiSELSdtJh0nnSPdIrMpmsTXYmR5MF5O3kJvJF8mPyWwmKhLGEjwRbYr1EjUS7xJDEC0m8pJaki+QqyTzJSsmTkgOS01J4KW0pNymm1DqpGqlTUsNSs9IUaTPpQOk06VLpo9JXpSdlsDLaMh4ybJlCmUMyF2XGKAhFg+JGYVE2URoolyjjVAxVh+pDTaaWUL+j9lNnZGVkLWXDZXNka2TPyI7QEJo2zYeWSiujnaDdob2XU5ZzkePIbZNrkRuSm5NfIu8sz5Evlm+Vvy3/XoGu4KGQorBToUPhkSJKUV8xWDFb8YDiJcXpJdQl9ktYS4qXnFhyXwlW0lcKUVqjdEipT2lWWUXZSzlDea/yReVpFZqKs0qySoXKWZUpVYqqoypXtUL1nOozuizdhZ5Kr6L30GfUlNS81YRqdWr9avPqOurL1QvUW9UfaRA0GBoJGhUa3RozmqqaAZr5ms2a97XwWgytJK09Wr1ac9o62hHaW7Q7tCd15HV8dPJ0mnUe6pJ1nXRX69br3tLD6DH0UvT2693Qh/Wt9JP0a/QHDGADawOuwX6DQUO0oa0hz7DecNiIZORilGXUbDRqTDP2Ny4w7jB+YaJpEm2y06TX5JOplWmqaYPpAzMZM1+zArMus9/N9c1Z5jXmtyzIFp4W6y06LV5aGlhyLA9Y3rWiWAVYbbHqtvpobWPNt26xnrLRtImz2WczzKAyghiljCu2aFtX2/W2p23f2VnbCexO2P1mb2SfYn/UfnKpzlLO0oalYw7qDkyHOocRR7pjnONBxxEnNSemU73TE2cNZ7Zzo/OEi55Lsssxlxeupq581zbXOTc7t7Vu590Rdy/3Yvd+DxmP5R7VHo891T0TPZs9Z7ysvNZ4nfdGe/t57/Qe9lH2Yfk0+cz42viu9e3xI/mF+lX7PfHX9+f7dwXAAb4BuwIeLtNaxlvWEQgCfQJ3BT4K0glaHfRjMCY4KLgm+GmIWUh+SG8oJTQ29GjomzDXsLKwB8t1lwuXd4dLhseEN4XPRbhHlEeMRJpEro28HqUYxY3qjMZGh0c3Rs+u8Fixe8V4jFVMUcydlTorc1ZeXaW4KnXVmVjJWGbsyTh0XETc0bgPzEBmPXM23id+X/wMy421h/Wc7cyuYE9xHDjlnIkEh4TyhMlEh8RdiVNJTkmVSdNcN24192Wyd3Jt8lxKYMrhlIXUiNTWNFxaXNopngwvhdeTrpKekz6YYZBRlDGy2m717tUzfD9+YyaUuTKzU0AV/Uz1CXWFm4WjWY5ZNVlvs8OzT+ZI5/By+nL1c7flTuR55n27BrWGtaY7Xy1/Y/7oWpe1deugdfHrutdrrC9cP77Ba8ORjYSNKRt/KjAtKC94vSliU1ehcuGGwrHNXpubiySK+EXDW+y31G5FbeVu7d9msW3vtk/F7OJrJaYllSUfSlml174x+6bqm4XtCdv7y6zLDuzA7ODtuLPTaeeRcunyvPKxXQG72ivoFcUVr3fH7r5aaVlZu4ewR7hnpMq/qnOv5t4dez9UJ1XfrnGtad2ntG/bvrn97P1DB5wPtNQq15bUvj/IPXi3zquuvV67vvIQ5lDWoacN4Q293zK+bWpUbCxp/HiYd3jkSMiRniabpqajSkfLmuFmYfPUsZhjN75z/66zxailrpXWWnIcHBcef/Z93Pd3Tvid6D7JONnyg9YP+9oobcXtUHtu+0xHUsdIZ1Tn4CnfU91d9l1tPxr/ePi02umaM7Jnys4SzhaeXTiXd272fMb56QuJF8a6Y7sfXIy8eKsnuKf/kt+lK5c9L1/sdek9d8XhyumrdldPXWNc67hufb29z6qv7Sern9r6rfvbB2wGOm/Y3ugaXDp4dshp6MJN95uXb/ncun572e3BO8vv3B2OGR65y747eS/13sv7WffnH2x4iH5Y/EjqUeVjpcf1P+v93DpiPXJm1H2070nokwdjrLHnv2T+8mG88Cn5aeWE6kTTpPnk6SnPqRvPVjwbf57xfH666FfpX/e90H3xw2/Ov/XNRM6Mv+S/XPi99JXCq8OvLV93zwbNPn6T9mZ+rvitwtsj7xjvet9HvJ+Yz/6A/VD1Ue9j1ye/Tw8X0hYW/gUDmPP8uaxzGQAAAJBQTFRF9WQT9IFf+8/D8VgsAAAA/vz8+Fgt/1VV8Ewc91os/wAA+Fos+Vos9lks/38A9Vks/z4+9lcq82I483hU+9bL/lUC8mpD/evl96aO+bil8E4g9Ylp9pZ695yB+se4//8A/OLbfwAA/39/1kcnz2Qv+Eol+LKd318ff38Avz8/qlUqqlVV1CoqzDMAzDMz708fgeY02QAAADB0Uk5TCf///gD/UwP/0AGwLo4CcAQW////A////////////wH/AgIIBwv/CAIEBgMGBQUQCsgGeAAAAt1JREFUeNq1l3mboyAMxrMrICCieHfsNefeu9//2y1gd7Ydg2XqM/mrRfMjiW84gATsgRCViyRJRFYYQtrQe4APS01YlrxaboIEHCAlyZNzE4qk7wDIHzqvnF9WMFZMkbAAAfD8/fy5mv4qj1BExgJawqY5iS7bttTE84SRhzjAQZrJ/+k0Zao9IUcLiQDS0+vl68i9fBY+CR0DkMQHYA76nOmSyrAQ5oCSFD6Ai6LrcgrhPgLwQFzRldSXaTlqcZZWEDBlkJHDm1HlR+V1wPQNZ3NJH5eZ5wDzEuSY7gLDCECfpjq8/bYMLwIQ2aZnVrbfbb3FY1qmFwapL0JqLkZbSWCuDeGqNbenBBvXQJ7ZG3O6Z4hh44aAEskKEwpW+dukYJ1/ItYDVqeQfSzgjnO++EIOefghT7pxux3rLglDCijCgG1DJ2uGjr8bcFc7977ZN71jbCr8NQYs4D86r9r/rgfLOuLvqRCgsy41fy3G9rgJARQewJ7253kHq2jAoOMVpQOPEeIT/EEf1JTWUUr+DT/FGkAm4V4EUtjEpJDZNRHVMt9Quo0g5BYQ0HLjxMNXAKrPVofDUht4JVtAsBl2TsP7Xb3EYEsAXg2+m5ptOBUHYEv9XL/4lhqqu4CSlwEnhk2lH3kQoK5V2qZioxjQGEwMwCK6JtAbYAFt1OK5R7UtflnAY9zCfqT7eQjC7s7kaxSAD7THWkGCJFE7g1viOgTQgo4D8B2lFdIK36BEm+HTbB1vaIO1QgklomU7Xb+7aAFbAqy9Q4CktuI77qqEe/VwXtnloUFbIbUATMvOw7biYPe1rh7dnz3eSxpavBl499LT/3bcBVpB26+gQm00bvy21jebMbAmGK8DFd7bbS5d968UQYC5/Xzz6AFfbj7luNM7kEgp4ktq6dr5ypq0YMpHQA635pC7Sxi4A766xb0SRsvpvvBAbjkwZ9OdAqZLxjPL3sUQOSPTBeovutFQVRWEb1oAAAAASUVORK5CYII=" alt="Shopee" width="26" height="26" style="width:76%;height:76%;object-fit:contain;display:block;">
      </div>
      <div class="brand-text">
        <div class="t1">Cockpit Operacional</div>
        <div class="t2">Shopee · First Mile</div>
      </div>
    </div>
    <label class="nav-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" id="nav-search" placeholder="Menu de pesquisa" autocomplete="off"></label>
    <div class="nav-group" data-group="painel">
      <button type="button" class="nav-group-head"><svg class="nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg><span class="nav-group-name">Visão geral</span><span class="nav-group-alert"></span><svg class="nav-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="nav-group-items">
        <div class="nav-item active" data-section="resumo"><span class="nav-txt">Resumo Geral</span></div>
      </div>
    </div>
    <div class="nav-group" data-group="svp">
      <button type="button" class="nav-group-head"><svg class="nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10l1.5-5h13L20 10"/><path d="M4 10h16v1.5a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0z"/><path d="M5 13v7h14v-7"/><path d="M10 20v-4h4v4"/></svg><span class="nav-group-name">SVP · Agências</span><span class="nav-group-alert"></span><svg class="nav-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="nav-group-items">
        <div class="nav-item" data-section="desempenho"><span class="nav-txt">Desempenho por Agência</span></div>
        <div class="nav-item" data-section="detalhe"><span class="nav-txt">Detalhe da Agência</span></div>
        <div class="nav-item" data-section="backlog"><span class="nav-txt">Análise de Backlog</span><span class="nav-badge" id="nav-backlog-badge" style="display:none">0</span></div>
        <div class="nav-item" data-section="excelencia"><span class="nav-txt">Programa de Excelência</span></div>
        <div class="nav-item" data-section="notasfiscais"><span class="nav-txt">Pagamentos</span><span class="nav-badge" id="nav-nf-badge" style="display:none">0</span></div>
        <div class="nav-item" data-section="crm"><span class="nav-txt">CRM</span></div>
        <div class="nav-item" data-section="historico"><span class="nav-txt">Inbound Pós-Fechamento</span></div>
        <div class="nav-item" data-section="sameday"><span class="nav-txt">Same Day</span></div>
        <div class="nav-item" data-section="wbr"><span class="nav-txt">Análise WBR</span></div>
        <div class="nav-item" data-section="otp"><span class="nav-txt">Falha de OTP</span></div>
        <div class="nav-item" data-section="losses"><span class="nav-txt">Losses</span></div>
      </div>
    </div>
    <div class="nav-group" data-group="fm">
      <button type="button" class="nav-group-head"><svg class="nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg><span class="nav-group-name">FM · Coletas</span><span class="nav-group-alert"></span><svg class="nav-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="nav-group-items">
        <div class="nav-item" data-section="coletas"><span class="nav-txt">Coletas ao vivo</span></div>
        <div class="nav-item" data-section="stuck"><span class="nav-txt">Stuck</span></div>
        <div class="nav-item" data-section="leadtime"><span class="nav-txt">Lead Time</span></div>
        <div class="nav-item" data-section="backlogloja"><span class="nav-txt">Backlog Seller &amp; PUDO</span></div>
        <div class="nav-item" data-section="forecast"><span class="nav-txt">Forecast x Coletado</span></div>
        <div class="nav-item" data-section="alocacoes"><span class="nav-txt">Alocações &amp; Rotas extras</span></div>
        <div class="nav-item" data-section="planosab"><span class="nav-txt">Plano Sábado &amp; Feriados</span></div>
        <div class="nav-item" data-section="loja"><span class="nav-txt">Desempenho por Loja</span></div>
        <div class="nav-item" data-section="nss"><span class="nav-txt">Tratativas de NSS</span><span class="nav-badge" id="nav-nss-badge" style="display:none">0</span></div>
      </div>
    </div>
    <div class="nav-group" data-group="dados">
      <button type="button" class="nav-group-head"><svg class="nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5.5" rx="8" ry="2.5"/><path d="M4 5.5v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-6"/><path d="M4 11.5v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-6"/></svg><span class="nav-group-name">Dados</span><span class="nav-group-alert"></span><svg class="nav-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="nav-group-items">
        <div class="nav-item" data-section="base"><span class="nav-txt">Base de Dados</span></div>
        <div class="nav-item" data-section="justificativas"><span class="nav-txt">Justificativas 🔒</span></div>
      </div>
    </div>
    <div class="nav-empty" id="nav-empty">Nenhuma aba encontrada</div>
    <div class="sidebar-foot">
      <div class="quem" id="quem" hidden><div class="quem-av" id="quem-av"></div><div class="quem-txt"><b id="quem-nome"></b><span id="quem-email"></span></div></div>
      <div class="sfoot-line">Desenvolvido por <b>Hellen Mirla</b></div>
      <div class="sfoot-line">Dúvidas e sugestões: <a href="mailto:hellen.mirla@shopee.com">hellen.mirla@shopee.com</a> ou SeaTalk</div>
      <div class="sfoot-copy">© ${new Date().getFullYear()} · Todos os direitos reservados</div>
    </div>
   </div>
  </div>

  <div class="main">
    <!-- Barra do celular: botão de menu + logo + atualizar (só aparece em telas pequenas) -->
    <div class="mobile-bar">
      <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Abrir menu">☰</button>
      <div class="mobile-title"><span>Cockpit Operacional</span><b id="mobile-section-name">Resumo Geral</b></div>
      <button class="mobile-filter-btn" id="mobile-filter-btn" aria-label="Filtros">Filtros<span id="mobile-filter-count"></span></button>
      <button class="mobile-refresh-btn" id="mobile-refresh-btn" aria-label="Atualizar">⟳</button>
    </div>
    <div class="error-banner" id="error-banner"></div>
    <div id="hist-banner" style="display:none; margin:0 0 12px; padding:10px 14px; border-radius:8px; border:1px solid var(--border); border-left:4px solid var(--brand); background:var(--surface-2); color:var(--text-primary); font-size:12.5px; line-height:1.5;"></div>
    <div class="topbar">
      <div class="filter filter-dop"><label id="f-dop-label">DOP</label>
        <input type="search" id="f-dop" list="f-dop-lista" placeholder="Nº ou nome da agência" autocomplete="off" title="Busque por número do DOP ou nome da agência. Para vários, separe por vírgula (ex.: 5803, 7887)">
        <datalist id="f-dop-lista"></datalist>
      </div>
      <div class="filter"><label>Responsável</label>
        <select id="f-resp"><option value="">Todos</option></select>
      </div>
      <div class="filter"><label>Sub-Regional</label>
        <select id="f-subreg"><option value="">Todos</option></select>
      </div>
      <div class="filter sd-data"><label>Data</label><input type="date" id="f-data"></div>
      <div class="filter"><label>Estação</label>
        <select id="f-estacao"><option value="">Todas</option></select>
      </div>
      <div class="filter"><label>Status Coleta</label>
        <select id="f-statuscoleta"><option value="">Todos</option></select>
      </div>
      <div class="filter"><label>Risco Operacional</label>
        <select id="f-risco"><option value="">Todos</option></select>
      </div>
      <div class="spacer"></div>
      <div class="update-chip" id="update-chip"><span class="live-dot" id="live-dot"></span> Sincronizando…</div>
      <button class="theme-btn primary" id="refresh-btn">⟳ Atualizar agora</button>
      <button class="theme-btn" id="theme-toggle">◑ Modo escuro</button>
    </div>

    <!-- RESUMO GERAL -->
    <div class="section active" id="sec-resumo">
      <div class="kpi-grid" style="margin-bottom:12px" id="kpi-grid"></div>
      <div class="kpi-grid kpi-grid-secondary" id="kpi-grid-extra"></div>

      <div class="grid2">
        <div class="card">
          <div class="card-head"><div class="card-title">⚠ Alertas — Prioridade</div><div class="card-link" id="alerts-toggle-top">Ver todas</div></div>
          <div class="col-head" style="display:grid;grid-template-columns:3px 1.3fr 0.55fr 0.95fr 0.7fr;gap:10px;">
            <span></span><span>Agência</span><span>DOP</span><span>Indicador</span><span>Valor</span>
          </div>
          <div id="alerts-list"></div>
          <div class="card-expand-btn" id="alerts-toggle-bottom">+ Ver todas as alertas</div>
        </div>
        <div class="card" id="card-poscoleta">
          <div class="card-head"><div class="card-title">📥 Recebidos pós-coleta por DOP</div><div class="losses-total" id="poscoleta-total"></div></div>
          <div id="rank-poscoleta"></div>
          <div class="card-expand-btn" id="poscoleta-toggle-bottom" style="display:none"></div>
        </div>
      </div>

      <div class="grid2">
        <div class="card">
          <div class="card-head"><div class="card-title" id="fifo-rank-titulo">📉 Ranking — Pior % FIFO (semana)</div><div class="card-link" id="fifo-resumo-toggle-top">Ver ranking completo</div></div>
          <div id="rank-fifo-resumo"></div>
          <div class="alert-sub" id="fifo-rank-nota" style="display:none; padding:8px 4px 0;"></div>
          <div class="card-expand-btn" id="fifo-resumo-toggle-bottom">+ Ver ranking completo</div>
        </div>
        <div class="card">
          <div class="card-head"><div class="card-title">📉 Ranking — Pior Same Day (semana)</div><div class="card-link" id="sameday-resumo-toggle-top">Ver ranking completo</div></div>
          <div id="rank-sameday-resumo"></div>
          <div class="card-expand-btn" id="sameday-resumo-toggle-bottom">+ Ver ranking completo</div>
        </div>
      </div>

      <!-- Sem coleta e Losses em linha inteira, um embaixo do outro -->
      <div class="card" style="margin-bottom:14px">
        <div class="card-head"><div class="card-title">🚚 Dops sem coleta há mais tempo</div><div class="losses-total" id="semcoleta-total"></div></div>
        <div class="table-wrap"><table class="data" id="table-sem-coleta"></table></div>
        <div class="card-expand-btn" id="semcoleta-toggle-bottom" style="display:none"></div>
      </div>

      <div class="card" style="margin-bottom:14px">
        <div class="card-head"><div class="card-title">💸 Maiores Ofensores — Losses</div><div class="losses-total" id="losses-total"></div></div>
        <div id="rank-losses"></div>
        <div class="card-expand-btn" id="losses-toggle-bottom" style="display:none"></div>
      </div>

      <div class="card" id="card-misscan" style="margin-bottom:14px">
        <div class="card-head"><div class="card-title">🔍 Maiores Ofensores — Mis Scan</div><div class="losses-total" id="misscan-total"></div></div>
        <div id="misscan-ctrl" style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin:0 0 10px;"></div>
        <div id="rank-misscan"></div>
        <div class="card-expand-btn" id="misscan-toggle-bottom" style="display:none"></div>
      </div>
    </div>

    <!-- SAME DAY -->
    <div class="section" id="sec-sameday">
      <div class="section-title">Same Day <span class="sd-sub" id="sd-subtitle">— carregando…</span></div>
      <div class="sd-toolbar">
        <div class="filter sd-data"><label>Data início</label><input type="date" id="sd-f-ini"></div>
        <div class="filter sd-data"><label>Data fim</label><input type="date" id="sd-f-fim"></div>
        <div class="sd-seg" id="sd-periodo">
          <button data-p="dia" class="active">Último dia</button>
          <button data-p="semana">Semana</button>
          <button data-p="7d">7 dias</button>
          <button data-p="mes">Mês</button>
        </div>
        <div class="filter"><label>Sub-regional</label><select id="sd-f-subreg" data-empty="Todas"></select></div>
        <div class="filter"><label>Station</label><select id="sd-f-station" data-empty="Todas"></select></div>
        <div class="filter"><label>Responsável</label><select id="sd-f-resp" data-empty="Todos"></select></div>
        <button class="theme-btn" id="sd-limpar">Limpar filtros</button>
      </div>
      <div class="kpi-grid" id="sd-kpis"></div>
      <div class="grid2">
        <div class="card">
          <div class="card-head"><div class="card-title">Same Day por Sub-regional</div><div class="sd-hint">clique numa barra para filtrar</div></div>
          <div id="sd-chart-subreg" class="sd-bars"></div>
        </div>
        <div class="card">
          <div class="card-head"><div class="card-title" id="sd-station-title">Same Day por Station</div><div class="sd-hint">clique numa barra para filtrar</div></div>
          <div id="sd-chart-station" class="sd-bars"></div>
          <div class="card-expand-btn" id="sd-station-more" style="display:none"></div>
        </div>
      </div>
      <div class="card" style="margin-bottom:14px">
        <div class="card-head"><div class="card-title">Evolução diária do Same Day</div><div class="sd-hint" id="sd-trend-hint"></div></div>
        <div id="sd-chart-trend" class="sd-trend"></div>
      </div>
      <div class="card">
        <div class="card-head">
          <div class="card-title">Ranking por Agência</div>
          <div class="sd-hint">ordenado pelos pacotes que ficaram fora do Same Day · clique no cabeçalho para reordenar</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px">
          <div class="search-box" style="margin:0;flex:1;min-width:220px"><input id="sd-busca" placeholder="Buscar por DOP, agência ou cidade…"></div>
          <button class="theme-btn" id="sd-exp-xlsx" title="Baixa o ranking inteiro (com os filtros e a busca aplicados) em Excel">⬇ Excel</button>
          <button class="theme-btn" id="sd-exp-sheets" title="Cria uma planilha Google com o ranking inteiro (com os filtros e a busca aplicados) e abre numa aba nova">📊 Abrir no Google Sheets</button>
        </div>
        <div class="table-wrap"><table class="data" id="sd-ranking"></table></div>
        <div class="card-expand-btn" id="sd-ranking-more" style="display:none"></div>
      </div>
    </div>

    <!-- JUSTIFICATIVAS (Dados) — protegida por senha de 4 dígitos -->
    <div class="section" id="sec-justificativas">
      <div class="section-title">Justificativas do dia <span class="sd-sub" id="ju-subtitle"></span></div>
      <div id="ju-gate" class="ju-gate">
        <form class="ju-gate-caixa" id="ju-gate-form" autocomplete="off">
          <div class="ju-gate-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div>
          <div class="ju-gate-tit">Área restrita</div>
          <div class="ju-gate-desc">Digite a senha de 4 dígitos para ver e responder as justificativas.</div>
          <label class="ju-sr" for="ju-pin">Senha</label>
          <input id="ju-pin" class="ju-pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="••••" autocomplete="off">
          <button type="submit" class="theme-btn primary ju-gate-btn" id="ju-pin-btn">Entrar</button>
          <div class="ju-gate-erro" id="ju-pin-erro" role="alert"></div>
        </form>
      </div>
      <div id="ju-app" style="display:none">
        <div class="ju-barra-topo">
          <nav class="ju-dias" id="ju-dias" aria-label="Dias"></nav>
          <div class="ju-acoes" style="align-items:center">
            <button type="button" class="theme-btn" id="ju-refresh">⟳ Atualizar</button>
            <button type="button" class="theme-btn primary" id="ju-btn-resumo">Gerar resumo do dia</button>
            <button type="button" class="theme-btn" id="ju-sair" title="Bloquear de novo">🔒 Sair</button>
            <div class="filter" style="min-width:220px; margin:0"><label>Station</label><select id="ju-f-station"><option value="">Todas</option></select></div>
          </div>
        </div>
        <div id="ju-aviso"></div>
        <div class="ju-kpis" id="ju-kpis"></div>
        <div class="card ju-sdsub" id="ju-sdsub"></div>
        <div class="ju-barra">
          <div></div>
          <div class="ju-filtro" role="group" aria-label="Mostrar">
            <button type="button" class="ju-pill ativo" data-juf="todas">Todos os indicadores</button>
            <button type="button" class="ju-pill" data-juf="pendentes">Só pendentes</button>
          </div>
        </div>
        <div id="ju-estacoes"></div>
      </div>
      <div class="ju-modal" id="ju-modal" hidden>
        <div class="ju-modal-caixa" role="dialog" aria-label="Resumo do dia">
          <div class="ju-modal-topo"><div class="ju-modal-tit" id="ju-modal-tit">Resumo do dia</div><button type="button" class="theme-btn" id="ju-modal-fechar">Fechar</button></div>
          <div class="sd-hint">Relatório pronto para mandar para a gestora — "Copiar" mantém a formatação ao colar no Docs, Gmail ou SeaTalk.</div>
          <div class="ju-resumo" id="ju-resumo-txt"></div>
          <div class="ju-modal-acoes"><button type="button" class="theme-btn" id="ju-imprimir">Exportar PDF</button><button type="button" class="theme-btn primary" id="ju-copiar">Copiar relatório</button></div>
        </div>
      </div>
      <datalist id="ju-analistas"></datalist>
    </div>

    <!-- LOSSES (SVP) -->
    <div class="section" id="sec-losses">
      <div class="section-title">Losses — pacotes perdidos <span class="sd-sub" id="ls-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter"><label>Período</label><select id="ls-f-per"><option value="semana">Semana atual</option><option value="semant">Semana anterior</option><option value="d7">Últimos 7 dias</option><option value="d30">Últimos 30 dias</option><option value="mes">Mês atual</option><option value="tudo">Todo o histórico</option><option value="custom">Personalizado</option></select></div>
        <div class="filter sd-data"><label>De</label><input type="date" id="ls-f-ini"></div>
        <div class="filter sd-data"><label>Até</label><input type="date" id="ls-f-fim"></div>
        <div class="filter"><label>Regional</label><select id="ls-f-reg"></select></div>
        <div class="filter"><label>Sub-regional</label><select id="ls-f-sub"></select></div>
        <div class="filter"><label>Coordenador</label><select id="ls-f-coord"></select></div>
        <div class="filter"><label>Analista</label><select id="ls-f-analista"></select></div>
        <div class="filter"><label>Canal</label><select id="ls-f-canal"></select></div>
        <div class="filter"><label>DOP</label><input id="ls-f-dop" list="ls-dop-lista" placeholder="Código ou nome da agência" autocomplete="off"><datalist id="ls-dop-lista"></datalist></div>
        <button class="theme-btn" id="ls-limpar">Limpar filtros</button>
        <button class="theme-btn" id="ls-refresh">⟳ Atualizar</button>
      </div>
      <div id="ls-loading"></div>
      <div id="ls-conteudo" style="display:none">
        <div class="kpi-grid kpi-grid-secondary" id="ls-kpis"></div>
        <div class="grid2">
          <div class="card">
            <div class="card-head"><div class="card-title">Pacotes perdidos por dia</div><div class="sd-hint">no período · nº de pacotes e valor</div></div>
            <div id="ls-chart-dia" class="sd-bars"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title">Por Sub-regional</div><div class="sd-hint">no período · clique para filtrar</div></div>
            <div id="ls-chart-sub" class="sd-bars"></div>
          </div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Losses por analista</div><div class="sd-hint">clique na linha para filtrar o analista</div></div>
          <div class="table-wrap"><table class="data" id="ls-tab-analista"></table></div>
          <div class="card-expand-btn" id="ls-analista-more" style="display:none"></div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">DOPs com mais pacotes perdidos</div></div>
          <div class="table-wrap"><table class="data" id="ls-tab-dop"></table></div>
          <div class="card-expand-btn" id="ls-dop-more" style="display:none"></div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Todos os pacotes perdidos</div><div class="losses-total" id="ls-lista-total"></div></div>
          <div style="display:flex;gap:8px;align-items:center;margin:0 0 10px;flex-wrap:wrap">
            <div class="search-box" style="margin:0;flex:1;min-width:220px"><input id="ls-busca" placeholder="Buscar pacote (BR…), DOP, agência, analista, cidade…"></div>
            <button class="theme-btn" id="ls-csv">⬇ Baixar CSV</button>
          </div>
          <div class="table-wrap"><table class="data" id="ls-tab-lista"></table></div>
          <div class="card-expand-btn" id="ls-more" style="display:none"></div>
        </div>
      </div>
    </div>

    <!-- PLANO SÁBADO / FERIADO (FM) -->
    <div class="section" id="sec-planosab">
      <div class="section-title">Plano de Sábado &amp; Feriados <span class="sd-sub" id="ps-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter"><label>Sub-regional</label><select id="ps-f-sub"></select></div>
        <div class="filter"><label>Station</label><select id="ps-f-station"></select></div>
        <div class="filter"><label>3PL</label><select id="ps-f-tpl"></select></div>
        <div class="filter"><label>Veículo</label><select id="ps-f-veic"></select></div>
        <button class="theme-btn" id="ps-limpar">Limpar filtros</button>
        <button class="theme-btn" id="ps-refresh">⟳ Atualizar</button>
      </div>
      <div id="ps-loading"></div>
      <div id="ps-conteudo" style="display:none">
        <div id="ps-vigencia"></div>
        <div class="kpi-grid kpi-grid-secondary" id="ps-kpis"></div>
        <div class="grid2">
          <div class="card">
            <div class="card-head"><div class="card-title">Rotas por Station</div><div class="sd-hint">clique para filtrar</div></div>
            <div id="ps-chart-station" class="sd-bars"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title">Rotas por Veículo</div><div class="sd-hint">clique para filtrar</div></div>
            <div id="ps-chart-veic" class="sd-bars"></div>
          </div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Rotas planejadas</div><div class="sd-hint">clique na rota para ver as paradas na ordem</div></div>
          <div class="search-box" style="margin:0 0 10px;"><input id="ps-busca" placeholder="Buscar rota, PUP/DOP, loja, bairro, cidade…"></div>
          <div class="table-wrap"><table class="data" id="ps-tab-rotas"></table></div>
          <div class="card-expand-btn" id="ps-more" style="display:none"></div>
        </div>
      </div>
    </div>

    <!-- STUCK (FM) -->
    <div class="section" id="sec-stuck">
      <div class="section-title">Stuck · pacotes pendentes com motorista <span class="sd-sub" id="st-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter"><label>Sub-regional</label><select id="st-f-sub"></select></div>
        <div class="filter"><label>Station</label><select id="st-f-station"></select></div>
        <div class="filter"><label>Transportador</label><select id="st-f-transp"></select></div>
        <div class="filter"><label>Aging</label><select id="st-f-aging"><option value="">Todos</option><option value="1">1 dia</option><option value="2">2 dias</option><option value="3">3 dias ou mais</option><option value="7">7 dias ou mais</option></select></div>
        <button class="theme-btn" id="st-limpar">Limpar filtros</button>
        <button class="theme-btn" id="st-refresh">⟳ Atualizar</button>
      </div>
      <div id="st-loading"></div>
      <div id="st-conteudo" style="display:none">
        <div class="kpi-grid kpi-grid-secondary" id="st-kpis"></div>
        <div class="grid2">
          <div class="card">
            <div class="card-head"><div class="card-title">Pacotes por aging</div><div class="sd-hint">dias parados com o motorista · clique para filtrar</div></div>
            <div id="st-chart-aging" class="sd-bars"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title">Pacotes por Station</div><div class="sd-hint">clique para filtrar</div></div>
            <div id="st-chart-station" class="sd-bars"></div>
          </div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Motoristas com pacotes stuck</div></div>
          <div class="table-wrap"><table class="data" id="st-tab-drv"></table></div>
          <div class="card-expand-btn" id="st-drv-more" style="display:none"></div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Lista de pacotes</div><div class="losses-total" id="st-lista-total"></div></div>
          <div class="search-box" style="margin:0 0 10px;"><input id="st-busca" placeholder="Buscar pacote (BR), pedido, motorista, loja, DOP, station…"></div>
          <div class="table-wrap"><table class="data" id="st-tab-lista"></table></div>
          <div class="card-expand-btn" id="st-more" style="display:none"></div>
        </div>
      </div>
    </div>

    <!-- FALHA DE OTP (FM) -->
    <div class="section" id="sec-otp">
      <div class="section-title">Falha de OTP <span class="sd-sub" id="otp-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter sd-data"><label>Data início</label><input type="date" id="otp-f-ini"></div>
        <div class="filter sd-data"><label>Data fim</label><input type="date" id="otp-f-fim"></div>
        <div class="sd-seg" id="otp-periodo">
          <button data-p="hoje">Hoje</button>
          <button data-p="ontem">D-1</button>
          <button data-p="semana">Semana</button>
          <button data-p="d7">7 dias</button>
          <button data-p="d30">30 dias</button>
        </div>
        <div class="filter"><label>Sub-regional</label><select id="otp-f-sub"></select></div>
        <div class="filter"><label>Station</label><select id="otp-f-station"></select></div>
        <div class="filter"><label>Transportadora</label><select id="otp-f-transp"></select></div>
        <div class="filter"><label>Tipo</label><select id="otp-f-tipo"></select></div>
        <div class="filter"><label>Analista</label><select id="otp-f-analista"></select></div>
        <button class="theme-btn" id="otp-limpar">Limpar filtros</button>
        <button class="theme-btn" id="otp-refresh">⟳ Atualizar</button>
      </div>
      <div id="otp-loading"></div>
      <div id="otp-conteudo" style="display:none">
        <div class="kpi-grid kpi-grid-secondary" id="otp-kpis"></div>
        <div class="grid2">
          <div class="card">
            <div class="card-head"><div class="card-title">% Falha de OTP por dia</div><div class="sd-hint">últimos 14 dias · % e nº de falhas</div></div>
            <div id="otp-chart-dia" class="sd-bars"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title">Falhas por Station</div><div class="sd-hint">no período · clique para filtrar</div></div>
            <div id="otp-chart-station" class="sd-bars"></div>
          </div>
        </div>
        <div class="grid2">
          <div class="card">
            <div class="card-head"><div class="card-title">DOPs com mais falha de OTP</div></div>
            <div class="table-wrap"><table class="data" id="otp-tab-dop"></table></div>
            <div class="card-expand-btn" id="otp-dop-more" style="display:none"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title">Motoristas com mais falha de OTP</div></div>
            <div class="table-wrap"><table class="data" id="otp-tab-drv"></table></div>
            <div class="card-expand-btn" id="otp-drv-more" style="display:none"></div>
          </div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Lista de falhas</div><div class="losses-total" id="otp-lista-total"></div></div>
          <div class="search-box" style="margin:0 0 10px;"><input id="otp-busca" placeholder="Buscar task, DOP, motorista, station, ocorrência, justificativa…"></div>
          <div class="table-wrap"><table class="data" id="otp-tab-lista"></table></div>
          <div class="card-expand-btn" id="otp-more" style="display:none"></div>
        </div>
      </div>
    </div>

    <!-- COLETAS AO VIVO (FM) -->
    <div class="section" id="sec-coletas">
      <div class="section-title">Coletas ao vivo <span class="sd-sub" id="co-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter"><label>Sub-regional</label><select id="co-f-sub"></select></div>
        <div class="filter"><label>Station</label><select id="co-f-station"></select></div>
        <div class="filter"><label>Transportadora</label><select id="co-f-agencia"></select></div>
        <div class="filter"><label>Status do dia</label><select id="co-f-estado"></select></div>
        <button class="theme-btn" id="co-limpar">Limpar filtros</button>
        <button class="theme-btn" id="co-refresh">⟳ Atualizar</button>
      </div>
      <div id="co-loading"></div>
      <div id="co-conteudo" style="display:none">
        <div class="kpi-grid" id="co-kpis"></div>
        <div class="grid2">
          <div class="card">
            <div class="card-head"><div class="card-title">Status das coletas hoje</div><div class="sd-hint">PUPs · clique para filtrar</div></div>
            <div id="co-chart-estado" class="sd-bars"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title">Coletado hoje por Station</div><div class="sd-hint">pacotes · clique para filtrar</div></div>
            <div id="co-chart-station" class="sd-bars"></div>
            <div class="card-expand-btn" id="co-station-more" style="display:none"></div>
          </div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Motoristas hoje</div><div class="sd-hint">pacotes coletados · PUPs visitados</div></div>
          <div id="co-chart-driver" class="sd-bars"></div>
          <div class="card-expand-btn" id="co-driver-more" style="display:none"></div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">PUPs</div><div class="losses-total" id="co-tab-total"></div></div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-bottom:10px;">
            <div class="sd-seg" id="co-seg">
              <button data-v="hoje" class="active">Com task hoje</button>
              <button data-v="coletando">Coletando agora</button>
              <button data-v="falha">Falhas</button>
              <button data-v="semvisita">Sem visita hoje</button>
              <button data-v="fora">Fora do raio</button>
              <button data-v="todas">Todos</button>
            </div>
            <div class="search-box" style="flex:1; min-width:220px; margin:0;"><input id="co-busca" placeholder="Buscar PUP, loja, motorista, rota, justificativa…"></div>
          </div>
          <div class="table-wrap"><table class="data" id="co-tab"></table></div>
          <div class="card-expand-btn" id="co-more" style="display:none"></div>
        </div>
      </div>
    </div>

    <!-- LEAD TIME -->
    <div class="section" id="sec-leadtime">
      <div class="section-title">Lead Time <span class="sd-sub" id="lt-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter sd-data"><label>Data início</label><input type="date" id="lt-f-ini"></div>
        <div class="filter sd-data"><label>Data fim</label><input type="date" id="lt-f-fim"></div>
        <div class="sd-seg" id="lt-periodo">
          <button data-p="dia">Último dia</button>
          <button data-p="semana">Semana</button>
          <button data-p="7d">7 dias</button>
          <button data-p="15d">15 dias</button>
        </div>
        <div class="filter"><label>Sub-regional</label><select id="lt-f-subreg" data-empty="Todas"></select></div>
        <div class="filter"><label>Station</label><select id="lt-f-station" data-empty="Todas"></select></div>
        <div class="filter"><label>Canal</label><select id="lt-f-canal" data-empty="Todos"></select></div>
        <button class="theme-btn" id="lt-limpar">Limpar filtros</button>
      </div>
      <div id="lt-loading"></div>
      <div id="lt-conteudo" style="display:none">
        <div class="kpi-grid" id="lt-kpis"></div>
        <div class="grid2">
          <div class="card">
            <div class="card-head"><div class="card-title">Lead time por Sub-regional</div><div class="sd-hint">quanto maior, pior · clique para filtrar</div></div>
            <div id="lt-chart-subreg" class="sd-bars"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title" id="lt-station-title">Lead time por Station</div><div class="sd-hint">clique para filtrar</div></div>
            <div id="lt-chart-station" class="sd-bars"></div>
            <div class="card-expand-btn" id="lt-station-more" style="display:none"></div>
          </div>
        </div>
        <div class="grid2">
          <div class="card">
            <div class="card-head"><div class="card-title">Lead time por dia</div><div class="lt-legenda" id="lt-trend-legenda"></div></div>
            <div id="lt-chart-trend" class="sd-trend"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title">On hold por dia</div><div class="sd-hint">pacotes</div></div>
            <div id="lt-chart-onhold" class="sd-bars"></div>
          </div>
        </div>
        <div class="card">
          <div class="card-head">
            <div class="card-title">Ranking por Agência</div>
            <div class="sd-hint">ordenado pelo tempo total (o que mais pesa no lead time) · clique no cabeçalho para reordenar</div>
          </div>
          <div class="search-box"><input id="lt-busca" placeholder="Buscar por DOP, agência, station ou justificativa…"></div>
          <div class="table-wrap"><table class="data" id="lt-ranking"></table></div>
          <div class="card-expand-btn" id="lt-ranking-more" style="display:none"></div>
        </div>
      </div>
    </div>

    <!-- DESEMPENHO -->
    <div class="section" id="sec-desempenho">
      <div class="section-title">Desempenho por Agência</div>
      <div class="card">
        <div class="table-wrap"><table class="data" id="table-desempenho"></table></div>
      </div>
    </div>

    <!-- DETALHE -->
    <div class="section" id="sec-detalhe">
      <div class="section-title">Detalhe da Agência</div>
      <div class="search-box"><input id="detail-search" placeholder="Buscar por DOP ou nome da agência…"></div>
      <div class="card" id="detail-card"><div class="empty-state">Busque uma agência pelo DOP ou nome para ver o detalhe completo.</div></div>
    </div>

    <!-- ANALISE DE BACKLOG -->
    <div class="section" id="sec-backlog">
      <div class="section-title">Análise de Backlog — Pacotes Arrastados por Dia</div>
      <div class="card">
        <div class="card-head">
          <div class="card-title">📦 Pacotes parados por frente e analista</div>
          <div class="card-link" id="backlog-refresh">Atualizar</div>
        </div>
        <div style="display:flex; gap:14px; flex-wrap:wrap; margin-bottom:14px;">
          <div class="filter"><label>Frente</label><select id="backlog-f-frente"><option value="">Todas</option></select></div>
          <div class="filter"><label>Regional</label><select id="backlog-f-regional"><option value="">Todas</option></select></div>
          <div class="filter"><label>Sub-Regional</label><select id="backlog-f-subregional"><option value="">Todas</option></select></div>
          <div class="filter"><label>Analista</label><select id="backlog-f-analista"><option value="">Todos</option></select></div>
          <div class="filter"><label>Station</label><div class="ms" id="backlog-ms-estacao"><button type="button" class="ms-btn"><span class="ms-txt">Todas</span><span class="ms-seta">▾</span></button><div class="ms-painel"></div></div></div>
        </div>
        <div class="search-box"><input id="backlog-search" placeholder="Buscar por analista, DOP ou nome da agência…"></div>
        <div class="col-head">Prioridade para pacotes D3 ou mais (D1-D2 ainda não são críticos) — clique no analista para ver os DOPs</div>
        <div id="backlog-list"><div class="empty-state">Abra esta aba para carregar a análise de backlog.</div></div>
      </div>
    </div>

    <!-- NOTAS FISCAIS PENDENTES -->
    <!-- PROGRAMA DE EXCELÊNCIA -->
    <div class="section" id="sec-excelencia">
      <div class="section-title">Programa de Excelência <span class="sd-sub" id="exc-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter"><label>Período</label><select id="exc-f-per"></select></div>
        <div class="filter"><label>Regional</label><select id="exc-f-reg"></select></div>
        <div class="filter"><label>Sub-regional</label><select id="exc-f-sub"></select></div>
        <div class="filter" style="min-width:180px"><label>DOP</label><input type="search" id="exc-f-dop" placeholder="Nº ou nome da agência" autocomplete="off"></div>
        <div class="filter"><label>Analista</label><select id="exc-f-analista"></select></div>
        <div class="filter"><label>Medalha</label><select id="exc-f-med"></select></div>
        <button class="theme-btn" id="exc-limpar">Limpar filtros</button>
        <button class="theme-btn" id="exc-refresh">⟳ Atualizar</button>
      </div>
      <div id="exc-loading"></div>
      <div id="exc-conteudo" style="display:none">
        <div class="kpi-grid exc-kpis" id="exc-kpis"></div>
        <div class="grid2 exc-g">
          <div class="card">
            <div class="card-head"><div class="card-title">📊 Distribuição por medalha</div><div class="sd-hint">clique para filtrar</div></div>
            <div id="exc-dist"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title">🚫 Por que ficaram inaptas</div><div class="sd-hint">uma agência pode ter mais de um motivo</div></div>
            <div id="exc-motivos"></div>
            <div class="card-head" style="margin-top:18px"><div class="card-title">⚠ Pênaltis mais comuns</div><div class="sd-hint">agências com o pênalti</div></div>
            <div id="exc-pens"></div>
            <div class="card-head" style="margin-top:18px"><div class="card-title">📉 Onde as agências mais perdem pontos</div><div class="sd-hint">pontos que faltam, somados</div></div>
            <div id="exc-perdas"></div>
          </div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">🏪 Agências</div><div class="sd-hint" id="exc-tab-hint"></div></div>
          <div class="table-wrap"><table class="data" id="exc-tab"></table></div>
          <div class="card-expand-btn" id="exc-more" style="display:none"></div>
        </div>
        <div class="card" id="exc-det" style="display:none"></div>
      </div>
    </div>

    <div class="section" id="sec-notasfiscais">
      <div class="section-title">Pagamentos</div>
      <div class="card">
        <div class="card-head">
          <div class="card-title">📄 Notas fiscais pendentes de validação</div>
          <div class="card-link" id="nf-refresh">Atualizar</div>
        </div>
        <div id="nf-status" style="font-size:12px; color:var(--text-muted); margin:-4px 0 12px; line-height:1.5;"></div>
        <div style="display:flex; gap:14px; flex-wrap:wrap; margin-bottom:14px;">
          <div class="filter"><label>Mês</label><select id="nf-f-mes"><option value="">Todos</option></select></div>
          <div class="filter"><label>Regional</label><select id="nf-f-regional"><option value="">Todas</option></select></div>
          <div class="filter"><label>Sub-Regional</label><select id="nf-f-subregional"><option value="">Todas</option></select></div>
          <div class="filter"><label>Analista</label><select id="nf-f-analista"><option value="">Todos</option></select></div>
        </div>
        <div class="kpi-grid" style="grid-template-columns:repeat(2,1fr);" id="nf-kpi-grid"></div>
      </div>

      <!-- EMISSÕES DE NF (mesma visão do "Emissions Details" do Data Studio) -->
      <div class="card" style="margin-top:14px;">
        <div class="card-head">
          <div class="card-title">💰 Resumo financeiro por Status SVP</div>
        </div>
        <div style="display:flex; gap:14px; flex-wrap:wrap; margin-bottom:14px;">
          <div class="filter"><label>Status SVP</label><select id="nf-f-statussvp"><option value="">Todos</option></select></div>
          <div class="filter"><label>Status Pagamento</label><select id="nf-f-statuspag"><option value="">Todos</option></select></div>
        </div>
        <div class="col-head" style="padding:0 0 8px;">Usa também os filtros Mês, Regional, Sub-Regional e Analista aqui de cima</div>
        <div class="table-wrap" id="nf-em-resumo"><div class="empty-state">Abra esta aba para carregar as emissões.</div></div>
      </div>

      <div class="card" style="margin-top:14px; margin-bottom:14px;">
        <div class="card-head">
          <div class="card-title">📊 Emissões de NF por Sub-Regional</div>
        </div>
        <div id="nf-em-legenda" style="display:flex; flex-wrap:wrap; gap:6px 16px; margin-bottom:10px;"></div>
        <div id="nf-em-chart"></div>
      </div>

      <div class="grid3">
        <div class="card">
          <div class="card-head"><div class="card-title">Notas pendentes por Regional</div></div>
          <div id="nf-rank-regional"></div>
        </div>
        <div class="card">
          <div class="card-head"><div class="card-title">Notas pendentes por Sub-Regional</div></div>
          <div id="nf-rank-subregional"></div>
        </div>
        <div class="card">
          <div class="card-head"><div class="card-title">Notas pendentes por Analista</div></div>
          <div id="nf-rank-analista"></div>
        </div>
      </div>

      <div class="card">
        <div class="card-head"><div class="card-title">DOPs com nota fiscal pendente</div></div>
        <div class="table-wrap"><table class="data" id="nf-table"></table></div>
      </div>
    </div>

    <!-- BASE -->
    <div class="section" id="sec-base">
      <div class="section-title">Base de Dados</div>
      <div class="card">
        <div class="table-wrap"><table class="data" id="table-base"></table></div>
      </div>
    </div>

    <!-- CRM (planilha da CRM, estilo Excel) -->
    <!-- ALOCAÇÕES & ROTAS EXTRAS -->
    <div class="section" id="sec-alocacoes">
      <div class="section-title">Alocações &amp; Rotas extras <span class="sd-sub" id="al-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter sd-data"><label>Data início</label><input type="date" id="al-f-ini"></div>
        <div class="filter sd-data"><label>Data fim</label><input type="date" id="al-f-fim"></div>
        <div class="sd-seg" id="al-periodo">
          <button data-p="dia">Último dia</button>
          <button data-p="semana">Semana</button>
          <button data-p="7d">7 dias</button>
          <button data-p="tudo">Tudo</button>
        </div>
        <div class="filter"><label>Sub-regional</label><select id="al-f-sub"></select></div>
        <div class="filter"><label>Station</label><select id="al-f-station"></select></div>
        <div class="filter"><label>Tipo de rota</label><select id="al-f-tipo"></select></div>
        <button class="theme-btn" id="al-limpar">Limpar filtros</button>
      </div>
      <div id="al-loading"></div>
      <div id="al-conteudo" style="display:none">
        <div class="kpi-grid" id="al-kpis"></div>
        <div class="grid2">
          <div class="card">
            <div class="card-head"><div class="card-title">% Alocação por Sub-regional</div><div class="sd-hint">linha tracejada = média · clique para filtrar</div></div>
            <div id="al-chart-sub" class="sd-bars"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title">% Alocação por Station</div><div class="sd-hint">pior primeiro · clique para filtrar</div></div>
            <div id="al-chart-station" class="sd-bars"></div>
            <div class="card-expand-btn" id="al-station-more" style="display:none"></div>
          </div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Rotas por dia</div><div class="sd-hint">rotas únicas (duplicidades fora)</div></div>
          <div class="table-wrap"><table class="data" id="al-tab-dia"></table></div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Rotas extras e de apoio por Station</div><div class="sd-hint">% = (extras + apoio) ÷ rotas planejadas</div></div>
          <div class="table-wrap"><table class="data" id="al-tab-station"></table></div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Detalhe das rotas</div><div class="losses-total" id="al-det-total"></div></div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-bottom:10px;">
            <div class="sd-seg" id="al-det-seg">
              <button data-v="naoaloc" class="active">Não alocadas</button>
              <button data-v="extra">Extras</button>
              <button data-v="apoio">Apoio</button>
              <button data-v="naoreal">Não realizadas</button>
              <button data-v="inferior">Veículo inferior</button>
              <button data-v="todas">Todas</button>
            </div>
            <div class="search-box" style="flex:1; min-width:220px; margin:0;"><input id="al-busca" placeholder="Buscar rota, station, motorista, transportadora…"></div>
          </div>
          <div class="table-wrap"><table class="data" id="al-tab-det"></table></div>
          <div class="card-expand-btn" id="al-det-more" style="display:none"></div>
        </div>
      </div>
    </div>

    <!-- NSS FORA DO RAIO -->
    <div class="section" id="sec-nss">
      <div class="section-title">Tratativas de NSS <span class="sd-sub" id="nss-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter sd-data"><label>Data início</label><input type="date" id="nss-f-ini"></div>
        <div class="filter sd-data"><label>Data fim</label><input type="date" id="nss-f-fim"></div>
        <div class="sd-seg" id="nss-periodo">
          <button data-p="hoje">Hoje</button>
          <button data-p="ontem">Ontem</button>
          <button data-p="7d">7 dias</button>
          <button data-p="tudo">Tudo</button>
        </div>
        <div class="filter"><label>Sub-regional</label><select id="nss-f-sub"></select></div>
        <div class="filter"><label>Station</label><select id="nss-f-station"></select></div>
        <div class="filter"><label>Justificativa</label><select id="nss-f-just"></select></div>
        <div class="filter"><label>Resultado (analista)</label><select id="nss-f-res"></select></div>
        <div class="filter"><label>Tipo</label><select id="nss-f-tipo"></select></div>
        <button class="theme-btn" id="nss-limpar">Limpar filtros</button>
      </div>
      <div id="nss-loading"></div>
      <div id="nss-conteudo" style="display:none">
        <div class="empty-state" id="nss-diag" style="display:none; margin-bottom:12px"></div>
        <div class="kpi-grid" id="nss-kpis"></div>
        <div class="grid2">
          <div class="card">
            <div class="card-head"><div class="card-title">Casos por Station</div><div class="sd-hint">clique para filtrar</div></div>
            <div id="nss-chart-station" class="sd-bars"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title">Justificativa do motorista</div><div class="sd-hint">clique para filtrar</div></div>
            <div id="nss-chart-just" class="sd-bars"></div>
          </div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Drivers com mais casos</div><div class="sd-hint">no período filtrado</div></div>
          <div class="table-wrap"><table class="data" id="nss-tab-driver"></table></div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Detalhe dos casos</div><div class="losses-total" id="nss-total"></div></div>
          <div class="search-box" style="margin:0 0 10px;"><input id="nss-busca" placeholder="Buscar driver, seller, station, task…"></div>
          <div class="table-wrap"><table class="data" id="nss-tab-det"></table></div>
          <div class="card-expand-btn" id="nss-det-more" style="display:none"></div>
        </div>
      </div>
    </div>

    <!-- VOLUME COLETADO -->
    <div class="section" id="sec-volume">
      <div class="section-title">Volume Coletado <span class="sd-sub" id="vc-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter sd-data"><label>Data início</label><input type="date" id="vc-f-ini"></div>
        <div class="filter sd-data"><label>Data fim</label><input type="date" id="vc-f-fim"></div>
        <div class="sd-seg" id="vc-periodo">
          <button data-p="dia">Último dia</button>
          <button data-p="7d">7 dias</button>
          <button data-p="30d">30 dias</button>
          <button data-p="hoje">Hoje (parcial)</button>
        </div>
        <div class="filter"><label>Sub-regional</label><select id="vc-f-sub"></select></div>
        <div class="filter"><label>Station</label><select id="vc-f-station"></select></div>
        <button class="theme-btn" id="vc-limpar">Limpar filtros</button>
      </div>
      <div id="vc-loading"></div>
      <div id="vc-conteudo" style="display:none">
        <div class="kpi-grid" id="vc-kpis"></div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Volume por dia</div><div class="sd-hint" id="vc-trend-hint">laranja = período escolhido</div></div>
          <div id="vc-chart-trend" class="sd-trend"></div>
        </div>
        <div class="grid2">
          <div class="card">
            <div class="card-head"><div class="card-title">Volume por Sub-regional</div><div class="sd-hint">clique para filtrar</div></div>
            <div id="vc-chart-sub" class="sd-bars"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title">Volume por Station</div><div class="sd-hint">clique para filtrar</div></div>
            <div id="vc-chart-station" class="sd-bars"></div>
            <div class="card-expand-btn" id="vc-station-more" style="display:none"></div>
          </div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Volume por loja</div><div class="losses-total" id="vc-lojas-total"></div></div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-bottom:10px;">
            <div class="search-box" style="flex:1; min-width:220px; margin:0;"><input id="vc-busca" placeholder="Buscar loja (Shop ID / DOP), nome ou station…"></div>
          </div>
          <div class="sd-hint" id="vc-lojas-aviso" style="margin-bottom:8px"></div>
          <div class="table-wrap"><table class="data" id="vc-tab-lojas"></table></div>
          <div class="card-expand-btn" id="vc-lojas-more" style="display:none"></div>
        </div>
      </div>
    </div>

    <!-- FORECAST x COLETADO -->
    <div class="section" id="sec-forecast">
      <div class="section-title">Forecast x Coletado <span class="sd-sub" id="fc-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter sd-data"><label>Data início</label><input type="date" id="fc-f-ini"></div>
        <div class="filter sd-data"><label>Data fim</label><input type="date" id="fc-f-fim"></div>
        <div class="sd-seg" id="fc-periodo">
          <button data-p="ontem">Último dia</button>
          <button data-p="7d">7 dias</button>
          <button data-p="30d">30 dias</button>
          <button data-p="mes">Mês atual</button>
          <button data-p="hoje">Hoje (parcial)</button>
          <button data-p="prox">Próximos 7 dias</button>
        </div>
        <div class="filter"><label>Sub-regional</label><select id="fc-f-sub"></select></div>
        <div class="filter"><label>Station</label><select id="fc-f-station"></select></div>
        <button class="theme-btn" id="fc-limpar">Limpar filtros</button>
      </div>
      <div id="fc-loading"></div>
      <div id="fc-conteudo" style="display:none">
        <div class="kpi-grid" id="fc-kpis"></div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Coletado x Forecast por dia</div><div class="sd-hint">barra = coletado (vermelha abaixo de 90%) · traço = forecast</div></div>
          <div id="fc-chart-trend" class="sd-trend"></div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Por Sub-regional</div><div class="sd-hint">clique para filtrar · dentro do previsto: 90% a 110%</div></div>
          <div class="table-wrap"><table class="data" id="fc-tab-sub"></table></div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Por Station</div><div class="losses-total" id="fc-st-total"></div></div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-bottom:10px;">
            <div class="filter"><label>Ordenar por</label><select id="fc-ordem"><option value="pior">Pior aderência</option><option value="melhor">Maior aderência</option><option value="dif">Maior falta (pacotes)</option><option value="volume">Maior forecast</option></select></div>
          </div>
          <div class="table-wrap"><table class="data" id="fc-tab-st"></table></div>
          <div class="card-expand-btn" id="fc-st-more" style="display:none"></div>
        </div>
      </div>
    </div>

    <!-- ANÁLISE WBR -->
    <div class="section" id="sec-wbr">
      <div class="section-title">Análise WBR <span class="sd-sub" id="wbr-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter"><label>Regional</label><select id="wbr-f-reg"></select></div>
        <div class="filter"><label>Responsável</label><select id="wbr-f-resp"></select></div>
        <div class="filter"><label>Semana</label><select id="wbr-f-sem"></select></div>
        <div class="filter sd-data"><label>Data do backlog</label><input type="date" id="wbr-f-dbkl"></div>
        <div class="filter sd-data"><label>Data do inbound</label><input type="date" id="wbr-f-dinb"></div>
        <button class="theme-btn" id="wbr-limpar">Limpar filtros</button>
      </div>
      <div id="wbr-loading"></div>
      <div id="wbr-conteudo" style="display:none">
        <div class="wbr-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(520px,1fr));gap:14px">
          <div class="card" id="wbr-card-bkl"></div>
          <div class="card" id="wbr-card-inb"></div>
          <div class="card" id="wbr-card-mis"></div>
          <div class="card" id="wbr-card-sd"></div>
          <div class="card" id="wbr-card-fifo"></div>
          <div class="card" id="wbr-card-loss"></div>
        </div>
      </div>
    </div>

    <!-- BACKLOG SELLER & PUDO -->
    <div class="section" id="sec-backlogloja">
      <div class="section-title">Backlog Seller &amp; PUDO <span class="sd-sub" id="bl-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter"><label>Data</label><select id="bl-f-data"><option value="">Hoje (ao vivo)</option></select></div>
        <div class="filter"><label>Sub-regional</label><select id="bl-f-sub"></select></div>
        <div class="filter"><label>Station</label><select id="bl-f-station"></select></div>
        <div class="filter"><label>Canal</label><select id="bl-f-canal"></select></div>
        <div class="filter"><label>Rota MPU</label><select id="bl-f-mpu"></select></div>
        <button class="theme-btn" id="bl-limpar">Limpar filtros</button>
        <button class="theme-btn" id="bl-refresh">⟳ Atualizar</button>
      </div>
      <div id="bl-loading"></div>
      <div id="bl-conteudo" style="display:none">
        <div class="kpi-grid" id="bl-kpis"></div>
        <div class="grid2">
          <div class="card">
            <div class="card-head"><div class="card-title">Backlog por aging</div><div class="sd-hint">pacotes</div></div>
            <div id="bl-chart-aging" class="sd-bars"></div>
          </div>
          <div class="card">
            <div class="card-head"><div class="card-title">Backlog por Sub-regional</div><div class="sd-hint">clique para filtrar</div></div>
            <div id="bl-chart-sub" class="sd-bars"></div>
          </div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Backlog por Station</div><div class="sd-hint">maior primeiro · clique para filtrar</div></div>
          <div id="bl-chart-station" class="sd-bars"></div>
          <div class="card-expand-btn" id="bl-station-more" style="display:none"></div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Lojas com backlog</div><div class="losses-total" id="bl-lojas-total"></div></div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-bottom:10px;">
            <div class="sd-seg" id="bl-seg">
              <button data-v="todas" class="active">Todas</button>
              <button data-v="d2p">Com D2+</button>
              <button data-v="semcoleta">Sem coleta hoje</button>
              <button data-v="occ">Com ocorrência</button>
              <button data-v="fora">Fora do raio</button>
            </div>
            <div class="filter" style="margin:0"><label>Ordenar por</label><select id="bl-ordem">
              <option value="total">Total</option><option value="d2p">D2+</option><option value="d2">D-2</option>
              <option value="d1">D-1</option><option value="d0">D0</option><option value="onhold">On hold</option><option value="col0">Coletado D0</option>
            </select></div>
            <div class="search-box" style="flex:1; min-width:220px; margin:0;"><input id="bl-busca" placeholder="Buscar loja (ID / nome), station, cidade, ocorrência…"></div>
          </div>
          <div class="table-wrap"><table class="data" id="bl-tab"></table></div>
          <div class="card-expand-btn" id="bl-more" style="display:none"></div>
        </div>
      </div>
    </div>

    <!-- DESEMPENHO POR LOJA (ID da Loja) -->
    <div class="section" id="sec-loja">
      <div class="section-title">Desempenho por Loja <span class="sd-sub" id="ld-subtitle"></span></div>
      <div class="sd-toolbar">
        <div class="filter sd-data"><label>Data início</label><input type="date" id="ld-f-ini"></div>
        <div class="filter sd-data"><label>Data fim</label><input type="date" id="ld-f-fim"></div>
        <div class="sd-seg" id="ld-periodo">
          <button data-p="dia">Último dia</button>
          <button data-p="semana">Semana</button>
          <button data-p="7d">7 dias</button>
          <button data-p="tudo">Tudo</button>
        </div>
        <div class="filter"><label>Sub-regional</label><select id="ld-f-sub"></select></div>
        <div class="filter"><label>Station</label><select id="ld-f-station"></select></div>
        <div class="filter"><label>Transportadora</label><select id="ld-f-transp"></select></div>
        <div class="filter"><label>Raio</label><select id="ld-f-raio"></select></div>
        <button class="theme-btn" id="ld-limpar">Limpar filtros</button>
      </div>
      <div id="ld-loading"></div>
      <div id="ld-conteudo" style="display:none">
        <div class="kpi-grid" id="ld-kpis"></div>
        <div class="card" style="margin-bottom:14px" id="ld-card-vis">
          <div class="card-head"><div class="card-title">🔎 Detalhes gerais</div><div class="losses-total" id="ld-vis-total"></div></div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-bottom:10px;">
            <div class="sd-seg" id="ld-vis-seg">
              <button data-v="" class="active">Todas</button>
              <button data-v="Full Pickup">Full Pickup</button>
              <button data-v="No Show Seller">No Show Seller</button>
              <button data-v="No Show 3PL">No Show 3PL</button>
              <button data-v="Partial Pickup">Partial Pickup</button>
            </div>
            <div class="filter"><label>Justificativa</label><select id="ld-vis-just"></select></div>
            <label style="display:flex; align-items:center; gap:6px; font-size:12.5px; color:var(--text-secondary); cursor:pointer;"><input type="checkbox" id="ld-vis-reinc"> Só reincidentes</label>
            <div class="search-box" style="flex:1; min-width:220px; margin:0;"><input id="ld-vis-busca" placeholder="Buscar Shop ID (DOP, Unique, Seller Group), nome, station ou rota…"></div>
          </div>
          <div class="alert-sub" id="ld-vis-nota" style="display:none; margin:-4px 0 8px;"></div>
          <div class="table-wrap" style="max-height:460px; overflow:auto;"><table class="data" id="ld-tab-vis"></table></div>
          <div class="card-expand-btn" id="ld-vis-more" style="display:none"></div>
        </div>
        <div class="grid2">
          <div class="card" style="min-width:0">
            <div class="card-head"><div class="card-title">Performance por dia</div><div class="sd-hint">clique no dia para filtrar</div></div>
            <div class="table-wrap"><table class="data" id="ld-tab-dia"></table></div>
            <div class="card-head" style="margin-top:16px"><div class="card-title">Performance por semana</div><div class="sd-hint">todas as semanas da base</div></div>
            <div class="table-wrap"><table class="data" id="ld-tab-semana"></table></div>
          </div>
          <div class="card" style="min-width:0">
            <div class="card-head"><div class="card-title">Desempenho por 3PL</div><div class="sd-hint">clique para filtrar</div></div>
            <div class="table-wrap"><table class="data" id="ld-tab-3pl"></table></div>
          </div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Detalhamento diário de justificativas</div><div class="sd-hint">% sobre as visitas do dia · FP = Full Pickup · NSD = No Show 3PL · NSS = No Show Seller · PP = Partial Pickup</div></div>
          <div class="table-wrap"><table class="data" id="ld-tab-just"></table></div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Performance por Station</div><div class="sd-hint">pior % Full Pickup primeiro · clique para filtrar</div></div>
          <div class="table-wrap"><table class="data" id="ld-tab-station"></table></div>
        </div>
        <div class="card" style="margin-bottom:14px">
          <div class="card-head"><div class="card-title">Detalhe por loja</div><div class="losses-total" id="ld-det-total"></div></div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-bottom:10px;">
            <div class="sd-seg" id="ld-det-seg">
              <button data-v="todas" class="active">Todas as ocorrências</button>
              <button data-v="No Show Seller">No Show Seller</button>
              <button data-v="No Show 3PL">No Show 3PL</button>
              <button data-v="Partial Pickup">Partial Pickup</button>
              <button data-v="reinc">Só reincidentes</button>
            </div>
            <div class="search-box" style="flex:1; min-width:220px; margin:0;"><input id="ld-busca" placeholder="Buscar loja (DOP, Unique, Seller Group, nome), station ou rota…"></div>
          </div>
          <div class="table-wrap"><table class="data" id="ld-tab-det"></table></div>
          <div class="card-expand-btn" id="ld-det-more" style="display:none"></div>
        </div>
      </div>
    </div>

    <div class="section" id="sec-crm">
      <div class="section-title">CRM <span class="sd-sub" id="crm-subtitle"></span></div>
      <div class="card">
        <div class="card-head">
          <div class="card-title">📇 Base da CRM</div>
          <div style="display:flex; gap:16px; align-items:center;">
            <div class="card-link" id="crm-limpar" style="visibility:hidden">Limpar filtros</div>
            <div class="card-link" id="crm-refresh">Atualizar</div>
          </div>
        </div>
        <div class="search-box"><input type="text" id="crm-busca" placeholder="Buscar em todas as colunas…"></div>
        <div class="col-head" style="padding:0 0 10px;">Clique no nome da coluna para ordenar · use o botão ▾ de cada coluna para filtrar, como no Excel</div>
        <div class="crm-chips" id="crm-chips"></div>
        <div id="crm-loading"></div>
        <div class="table-wrap crm-wrap"><table class="data crm-table" id="crm-table"></table></div>
        <div class="card-expand-btn" id="crm-more" style="display:none"></div>
      </div>
    </div>

    <!-- HISTORICO POS-FECHAMENTO -->
        <div class="section" id="sec-historico">
      <div class="section-title">Inbound Pós-Fechamento</div>
      <div class="card">
        <div class="card-head">
          <div class="card-title">📦 Ranking — Agências</div>
          <div class="card-link" id="historico-refresh">Atualizar</div>
        </div>
        <div class="pill-row" id="historico-mode-pills">
          <div class="pill active" data-mode="dia">Por dia</div>
          <div class="pill" data-mode="semana">Por semana</div>
        </div>
        <div style="display:flex; gap:14px; flex-wrap:wrap; margin-bottom:14px;">
          <div class="filter" id="historico-period-filter" style="max-width:220px;">
            <label id="historico-period-label">Dia</label>
            <select id="historico-period-select"></select>
          </div>
          <div class="filter" style="max-width:220px; flex:1; min-width:180px;">
            <label>Buscar por DOP</label>
            <input id="historico-dop-input" type="text" inputmode="numeric" placeholder="Ex: 1722" style="width:100%; border:none; background:transparent; color:var(--text-primary); font-size:13px; outline:none; padding:0;">
          </div>
        </div>
        <div class="empty-state" id="historico-dop-search-msg" style="display:none; padding:0 0 12px; text-align:left; font-size:12px;"></div>
        <div class="hist-rank-list" id="table-historico"></div>
      </div>
      <div class="card" id="historico-chart-card" style="margin-top:14px; display:none;">
        <div class="card-head">
          <div class="card-title" id="historico-chart-title">Evolução diária da semana</div>
        </div>
        <svg id="historico-chart" viewBox="0 0 900 220" preserveAspectRatio="none"></svg>
      </div>
    </div>

  </div>
</div>
`);
}
// ==================== TEMA "COCKPIT OPERACIONAL" ====================
// Camada de visual por cima do style.css: fonte Inter, menu e topo escuros,
// ícones de linha no lugar dos emojis, cards e tabelas mais limpos.
// Para voltar ao visual antigo: troque TEMA_COCKPIT para false.
const TEMA_COCKPIT = true;
const TEMA_ICONES = {
  "📦":"ti-package","🚚":"ti-truck","🏪":"ti-building-store","📅":"ti-calendar","🗓":"ti-calendar","🎯":"ti-target-arrow",
  "✅":"ti-circle-check","⏳":"ti-hourglass","🚫":"ti-ban","⛔":"ti-ban","🔐":"ti-lock","🔒":"ti-lock","🔁":"ti-repeat",
  "📍":"ti-map-pin","🧑‍💼":"ti-user","🔍":"ti-search","📉":"ti-trending-down","🔻":"ti-trending-down","🔺":"ti-trending-up",
  "💸":"ti-cash","💰":"ti-coin","⬆":"ti-arrow-up","🧾":"ti-receipt","🧑‍✈️":"ti-steering-wheel","🤝":"ti-heart-handshake",
  "🛍":"ti-shopping-bag","🚨":"ti-alert-triangle","⚠":"ti-alert-triangle","⚠️":"ti-alert-triangle","🚐":"ti-bus","🙅":"ti-user-x",
  "🕘":"ti-clock","⏱":"ti-clock-hour-4","🔴":"ti-alert-circle","🔀":"ti-arrows-shuffle","📥":"ti-inbox","📋":"ti-clipboard-list",
  "📊":"ti-chart-bar","📈":"ti-chart-line","📄":"ti-file-text","🏭":"ti-building-factory","➕":"ti-plus","✋":"ti-hand-stop",
  "⚡":"ti-bolt","⏸":"ti-player-pause","👤":"ti-user","🏆":"ti-award","🔎":"ti-search","📌":"ti-pin","🧭":"ti-compass",
  "📦️":"ti-package","🗂":"ti-folders","🏁":"ti-flag","💬":"ti-message","🛑":"ti-hand-stop","📝":"ti-notes","🧑‍🤝‍🧑":"ti-users"
};
function temaIcone(e){
  if(!TEMA_COCKPIT || !e) return e || "";
  const k = String(e).trim();
  return TEMA_ICONES[k] ? `<i class="ti ${TEMA_ICONES[k]}" aria-hidden="true"></i>` : "";
}
if(TEMA_COCKPIT){
  const lk = document.createElement("link");
  lk.rel = "stylesheet"; lk.href = "https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@3/dist/tabler-icons.min.css";
  document.head.appendChild(lk);
  document.title = "Cockpit Operacional";
  const st = document.createElement("style");
  st.id = "tema-cockpit";
  st.textContent = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap");
body{ font-family:"Inter", system-ui, -apple-system, "Segoe UI", sans-serif; background:#0e1013; -webkit-font-smoothing:antialiased; letter-spacing:-.003em; }
.ti{ font-size:16px; line-height:1; vertical-align:-2px; }

/* ---- menu lateral escuro (padrão) ---- */
.sidebar{ --side-bg:#16181c; --side-bg-2:#16181c; --side-ink:#cfd2d8; --side-ink-strong:#ffffff; --side-muted:#7a7f88; --side-line:#25282e; border-right:1px solid #0f1114; }
.sidebar, .sidebar-inner{ background:#16181c; }
.sidebar-inner{ padding:20px 12px; }
.sidebar .brand{ padding:4px 8px 18px; gap:11px; }
.sidebar .brand-icon{ width:36px; height:36px; border-radius:9px; background:#ffffff; box-shadow:none; flex-shrink:0; }
.sidebar .brand-text{ min-width:0; }
.sidebar .brand-text .t1{ white-space:nowrap; font-size:15px; font-weight:650; color:#ffffff; text-transform:none; letter-spacing:-.01em; line-height:1.2; }
.sidebar .brand-text .t2{ font-size:11.5px; font-weight:400; color:#7a7f88; letter-spacing:0; line-height:1.3; margin-top:2px; }
.nav-search{ height:36px; background:#1d2025; border-color:#2b2f36; color:#7a7f88; margin:0 2px 10px; }
.nav-search input{ color:#fff; }
.nav-search input::placeholder{ color:#7a7f88; }
.nav-search:focus-within{ border-color:#ff7a59; color:#fff; }
.nav-group{ border-radius:0; background:transparent !important; }
.nav-group-head{ padding:14px 10px 6px; gap:9px; font-size:11px; font-weight:600; letter-spacing:.06em; text-transform:uppercase; color:#666b74; }
.nav-group-head:hover, .nav-group.has-active > .nav-group-head{ background:transparent; color:#9aa0a9; font-weight:600; }
.nav-group.has-active > .nav-group-head .nav-ico{ color:#ff7a59; }
.nav-ico{ width:15px; height:15px; }
.nav-chev{ width:13px; height:13px; opacity:.45; }
.nav-group-sub{ display:none; }
.sidebar .nav-item{ padding:8px 10px 8px 34px; margin:1px 0; border-radius:8px; font-size:13px; color:#cfd2d8; }
.sidebar .nav-item:hover{ background:#202329; color:#fff; }
.sidebar .nav-item.active{ background:#ee4d2d; color:#fff; font-weight:600; }
.sidebar .nav-item.active::before{ display:none; }
.sidebar .sidebar-foot{ font-size:11px; border-top-color:#25282e; color:#7a7f88; position:sticky; bottom:-20px; background:#16181c; padding-bottom:16px; margin-bottom:-20px; z-index:2; }
[data-theme="dark"] .sidebar .sidebar-foot{ background:#111214; }
.sidebar .sfoot-desc, .sidebar .sfoot-line b{ color:#e4e6ea; }
.sidebar .sidebar-foot a{ color:#ff8f66; word-break:normal; }
.sidebar .sfoot-line{ font-size:10.5px; margin-bottom:2px; }
.sidebar .sfoot-copy{ font-size:10px; margin-top:2px; }
.sidebar-inner:hover{ scrollbar-color:rgba(255,255,255,.2) transparent; }
body{ background:#0e1013; }

/* ---- quem está acessando (rodapé do menu) ---- */
.quem{ display:flex; align-items:center; gap:10px; padding:2px 2px 12px; }
.quem[hidden]{ display:none; }
.quem-av{ width:32px; height:32px; border-radius:50%; background:#ee4d2d; color:#fff; font-size:12px; font-weight:600; display:flex; align-items:center; justify-content:center; flex-shrink:0; letter-spacing:.02em; }
.quem-txt{ min-width:0; display:flex; flex-direction:column; line-height:1.3; }
.quem-txt b{ font-size:12.5px; font-weight:600; color:#e4e6ea; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.quem-txt span{ font-size:11px; color:#7a7f88; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }

/* ---- topo (filtros gerais) numa faixa escura (padrão) ---- */
.topbar{ gap:8px; }
.topbar .filter{ min-width:132px; }
.filter input[type=search], .filter input[type=text]{ border:0 !important; padding:0 !important; height:auto !important; background:transparent !important; box-shadow:none !important; }
@media (min-width:821px){
  .main{ padding-top:0; }
  .topbar{ background:#1d2025; margin:0 -22px 20px; padding:16px 22px; border-bottom:1px solid #2a2e35; }
  .topbar .filter{ background:#262a31; border-color:#353a42; }
  .topbar .filter label{ color:#8f95a0; }
  .topbar .filter select, .topbar .filter input, .topbar .ms-btn{ color:#f2f3f5; }
  .topbar .filter input::placeholder{ color:#8f95a0; }
  .topbar .filter select option{ color:#111; background:#fff; }
  .topbar .filter input[type=date]{ color-scheme:dark; }
  .topbar .ms-seta{ color:#8f95a0; }
  .topbar .ms.ativo .ms-txt{ color:#ff8f66; }
  .topbar .update-chip, .topbar .theme-btn:not(.primary){ background:#262a31; border-color:#353a42; color:#d5d8de; }
  .topbar .sd-toolbar.no-topo{ margin:0; flex:1 1 0; min-width:0; gap:8px; }
  .topbar.com-filtro-aba{ align-items:flex-start; flex-wrap:nowrap; }
  .topbar.com-filtro-aba > .spacer{ display:none; }
  .topbar.com-filtro-aba > .update-chip, .topbar.com-filtro-aba > .theme-btn{ flex-shrink:0; white-space:nowrap; margin-top:7px; }
  .topbar .sd-toolbar.no-topo .filter{ min-width:120px; }
  .topbar .sd-seg{ background:#262a31; border-color:#353a42; }
  .topbar .sd-seg button{ color:#cfd2d8; }
  .topbar .sd-seg button.active{ background:var(--brand); color:#fff; }
  .topbar .sd-aviso{ background:rgba(250,178,25,.16); color:#fac775; }
  .topbar input[type=search]:not(.filter input), .topbar input[type=text]:not(.filter input){ background:#262a31; border:1px solid #353a42; color:#f2f3f5; border-radius:8px; }
}
/* Modo escuro: usa as cores escuras originais do style.css no conteúdo (fundo preto) */
[data-theme="dark"] body{ background:#000; }
[data-theme="dark"] .sidebar, [data-theme="dark"] .sidebar-inner{ background:#111214; }
[data-theme="dark"] .topbar{ background:#17191c; border-bottom-color:#26282c; }

/* ---- filtros, botões e abas ---- */
.filter{ border-radius:8px; padding:6px 12px; }
.filter label{ text-transform:none; letter-spacing:0; font-size:11px; font-weight:500; }
.theme-btn, .update-chip{ border-radius:8px; font-weight:500; }
.theme-btn.primary{ font-weight:600; }
.sd-seg{ border-radius:8px; }
.sd-seg button{ font-weight:500; }

/* ---- títulos ---- */
.section-title{ display:flex; align-items:center; flex-wrap:wrap; gap:8px 12px; font-size:20px; font-weight:650; letter-spacing:-.015em; margin:6px 0 16px; }
.st-etq{ display:inline-flex; align-items:center; gap:8px; background:var(--brand); color:#fff; font-size:18px; font-weight:700; line-height:1.2; padding:7px 14px 7px 11px; border-radius:9px; letter-spacing:-.01em; white-space:nowrap; }
.st-etq .ti{ font-size:19px; color:#fff; vertical-align:0; }
.section-title .sd-sub, .st-resto{ font-size:12.5px; font-weight:400; color:var(--text-muted); letter-spacing:0; }
.sd-sub{ font-size:12.5px; font-weight:400; }

/* ---- cards de indicador ---- */
.kpi-grid{ gap:12px; }
.kpi{ border-radius:12px; padding:16px 18px; }
.kpi-label{ text-transform:none; letter-spacing:0; font-size:12.5px; font-weight:500; color:var(--text-secondary); gap:7px; margin-bottom:6px; }
.kpi-label .ti{ font-size:16px; color:var(--text-muted); }
.kpi-value{ font-size:26px; font-weight:650; letter-spacing:-.02em; font-variant-numeric:tabular-nums; }
.kpi-delta{ font-size:12px; line-height:1.45; }

/* ---- cards / painéis ---- */
.card{ border-radius:12px; padding:18px 20px; }
.card-head{ margin-bottom:14px; }
.card-title{ font-size:14.5px; font-weight:600; gap:8px; }
.card-title .ti{ font-size:17px; color:var(--text-muted); }
.card-link{ font-weight:550; }
.card-expand-btn{ border:0; border-top:1px solid var(--grid); border-radius:0; background:transparent; margin-top:6px; padding:10px 4px 0; font-weight:600; }
.card-expand-btn:hover{ opacity:1; text-decoration:underline; }

/* ---- tabelas e listas ---- */
table.data th{ font-size:11.5px; font-weight:500; color:var(--text-muted); }
table.data td{ padding:9px 10px; }
.col-head{ text-transform:none; letter-spacing:0; font-size:11.5px; font-weight:500; }
.alert-name{ font-weight:550; }
.badge{ border-radius:6px; font-weight:550; }
.detail-item{ border-radius:10px; }
.detail-item .l{ text-transform:none; letter-spacing:0; font-size:11.5px; }
.rank-num{ border-radius:6px; }
`;
  document.head.appendChild(st);

  // Títulos dos cards: troca o emoji do começo por ícone de linha
  const EMOJI = /^\s*(\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic})*)\s*/u;
  const trocarTitulos = ()=>{
    document.querySelectorAll(".card-title, .section-title, .card-head > div:first-child").forEach(el=>{
      if(el.dataset.tic) return;
      const no = [...el.childNodes].find(n=> n.nodeType===3 && n.textContent.trim());
      if(!no) return;
      const m = no.textContent.match(EMOJI);
      if(!m){ el.dataset.tic = "1"; return; }
      const cls = TEMA_ICONES[m[1]] || TEMA_ICONES[m[1].replace(/️/g,"")];
      no.textContent = no.textContent.slice(m[0].length);
      if(cls) no.parentNode.insertBefore(Object.assign(document.createElement("i"), {className:"ti " + cls}), no);
      el.dataset.tic = "1";
    });
  };
  // Título de cada tela: etiqueta laranja com o ícone da tela
  const TITULO_ICONES = [
    ["programa de excel","ti-award"], ["lead time","ti-clock-hour-4"], ["same day","ti-calendar-time"], ["falha de otp","ti-lock"], ["coletas ao vivo","ti-truck-delivery"],
    ["stuck","ti-package"], ["backlog seller","ti-packages"], ["forecast","ti-target-arrow"], ["alocações","ti-route"],
    ["plano de sábado","ti-calendar-event"], ["desempenho por loja","ti-building-store"], ["tratativas de nss","ti-message-report"],
    ["base de dados","ti-database"], ["justificativas","ti-file-pencil"], ["desempenho por agência","ti-chart-bar"],
    ["detalhe da agência","ti-building-store"], ["análise de backlog","ti-stack-2"], ["pagamentos","ti-cash"], ["crm","ti-address-book"],
    ["inbound","ti-inbox"], ["análise wbr","ti-report-analytics"], ["losses","ti-package-off"], ["volume coletado","ti-box"]
  ];
  const etiquetarTitulos = ()=>{
    document.querySelectorAll(".section-title").forEach(el=>{
      // tira o "— " do começo do subtítulo (o período agora fica ao lado da etiqueta)
      el.querySelectorAll(".sd-sub").forEach(sp=>{ const t = sp.textContent; if(/^\s*[—-]\s/.test(t)) sp.textContent = t.replace(/^\s*[—-]\s*/, ""); });
      if(el.dataset.etq) return;
      const no = [...el.childNodes].find(n=> n.nodeType===3 && n.textContent.trim());
      if(!no) return;
      const txt = no.textContent.trim();
      const m = txt.match(/^(.*?)\s+[—·]\s+(.*)$/);
      const titulo = m ? m[1] : txt, resto = m ? m[2] : "";
      const chave = titulo.toLowerCase();
      const ico = (TITULO_ICONES.find(([k])=> chave.indexOf(k) >= 0) || [, "ti-layout-dashboard"])[1];
      const etq = document.createElement("span");
      etq.className = "st-etq";
      etq.innerHTML = `<i class="ti ${ico}" aria-hidden="true"></i>`;
      etq.appendChild(document.createTextNode(titulo));
      el.insertBefore(etq, no);
      if(resto){ const r = document.createElement("span"); r.className = "st-resto"; r.textContent = resto; el.insertBefore(r, no); }
      el.removeChild(no);
      el.dataset.etq = "1";
    });
  };
  let agendado = false;
  new MutationObserver(()=>{ if(agendado) return; agendado = true; requestAnimationFrame(()=>{ agendado = false; trocarTitulos(); etiquetarTitulos(); }); })
    .observe(document.body, {childList:true, subtree:true});
  trocarTitulos(); etiquetarTitulos();
}
// Ícone da aba do navegador (favicon): usa o mesmo logo do menu lateral,
// que já vem embutido na página — não precisa de arquivo de imagem separado.
(function(){
  const img = document.querySelector(".brand-icon img");
  const svg = document.querySelector(".brand-icon svg");
  if(!img && !svg) return;
  let link = document.querySelector('link[rel="icon"]');
  if(!link){ link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
  link.removeAttribute("sizes");
  if(img){ link.type = "image/png"; link.href = img.src; }
  else { link.type = "image/svg+xml"; link.href = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#ee4d2d"/><g transform="translate(4 4)" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + svg.innerHTML + '</g></svg>'); }
})();
const CATS = ["#2a78d6","#eb6834","#1baf7a","#eda100","#e87ba4","#008300","#4a3aa7","#e34948"];
function num(v){ return (v===null||v===undefined||isNaN(v)) ? 0 : +v; }
function pct(v){ return (num(v)*100).toFixed(1)+"%"; }
function pct0(v){ return (num(v)*100).toFixed(0)+"%"; }
// % FIFO com "sem dados": null = agência sem pacote elegível no período
function pctFifo(v){ return (v===null || v===undefined || v==="") ? "sem dados" : pct0(v); }
function pct1(v){ return (num(v)*100).toFixed(1).replace(".",",")+"%"; }
function riskClass(r){
  if(!r) return "warning";
  r = r.toUpperCase();
  if(r.includes("BOM")||r.includes("OK")) return "good";
  if(r.includes("CRÍT")||r.includes("CRIT")) return "critical";
  return "warning";
}
function coletaClass(s){
  if(!s) return "warning";
  s = s.toUpperCase();
  if(s.includes("COLETOU")) return "good";
  if(s.includes("3+")) return "critical";
  return "warning";
}
// normalize rows
// ==================== FONTE DE DADOS AO VIVO ====================
// Cole aqui a URL do Web App do Apps Script (Deploy > New deployment > Web app).
// Veja instruções completas no arquivo DEPLOY.md.
const API_URL = "https://script.google.com/a/macros/shopee.com/s/AKfycbyAlO5tzyNj2xxOjZDRkT8GNov5h9HwEjaRHOvPypVwYkymldkqCXbY15lSIduc1UNTNQ/exec";
const REFRESH_INTERVAL_MS = 5 * 60 * 1000; // busca dados novos a cada 5 minutos
let DATA = [];
// Filtros do topo aceitam VÁRIOS valores (lista vazia = Todos)
let filters = { resp:[], subreg:[], cidade:[], estacao:[], statuscoleta:[], risco:[], dop:[] };
// (o filtro "Cidade" saiu do topo a pedido; filters.cidade continua existindo,
// sempre vazio, só pra não mexer nas funções que ainda consultam esse campo)
const FILTROS_TOPO = ["resp","subreg","estacao","statuscoleta","risco"];
// Estado de expansão dos cards "ver todas / ver ranking completo" do Resumo
// Geral — cada card colapsa para um preview curto por padrão e expande pra
// lista completa quando o link/botão é clicado (some ao clicar de novo).
let CURRENT_ROWS = [];
const expandState = { alerts:false, fifoResumo:false, sdResumo:false, losses:false, semColeta:false, posColeta:false, misScan:false };
function wireExpandToggle(topId, bottomId, stateKey, onToggle){
  const top = document.getElementById(topId), bottom = document.getElementById(bottomId);
  const handler = ()=>{ expandState[stateKey] = !expandState[stateKey]; onToggle(); };
  if(top) top.addEventListener("click", handler);
  if(bottom) bottom.addEventListener("click", handler);
}
function normalizeRows(raw){
  return raw.map(r => ({
    dop: r["DOP"], resp: r["RESPONSÁVEL"]||"Não informado", agencia: r["AGÊNCIA"]||r["NOME FANTASIA"]||"—",
    fantasia: r["NOME FANTASIA"]||r["AGÊNCIA"]||"—",
    cidade: r["CIDADE"]||"Não informado", estado: r["ESTADO"]||"Não informado", subreg: r["SUB-REGIONAL"]||"Não informado",
    estacao: r["CÓDIGO DA ESTAÇÃO"]||"Não informado",
    backlog: num(r["BACKLOG"]), backlogOps: num(r["BACKLOG TOTAL (OPS)"]),
    inbound: num(r["INBOUND"]), outbound: num(r["OUTBOUND"]),
    fifoHojeFlag: num(r["FIFO HOJE"]), sameDayFlag: num(r["SAME DAY"]),
    // FIFO da semana: célula em branco na BASE_TRATADA = agência sem pacote
    // elegível na semana ("sem dados"), que é diferente de 0%. Fica null.
    fifoSemana: (r["FIFO SEMANA"]==="" || r["FIFO SEMANA"]==null || isNaN(r["FIFO SEMANA"])) ? null : +r["FIFO SEMANA"],
    semana: r["SEMANA"],
    sameDaySemana: num(r["SAME DAY SEMANA"]),
    lost: num(r["LOST"]), pctAtrasados: num(r["% ATRASADOS"]),
    perdasQtd: num(r["QTD PACOTES PERDIDOS"]), perdasValor: num(r["VALOR PERDIDO (R$)"]),
    backlogEnvelhecido: num(r["BACKLOG ENVELHECIDO"]), totalAtrasados: num(r["TOTAL ATRASADOS"]),
    statusColeta: r["STATUS COLETA"]||"—", horasSemColeta: num(r["HORAS SEM COLETA"]),
    agingSemColeta: num(r["AGING SEM COLETA"]), ultimaColeta: r["ULTIMA COLETA"],
    risco: r["RISCO OPERACIONAL"]||"—",
    status: r["STATUS"]||"—", maturacao: r["MATURAÇÃO"]||"—", tevecoleta: r["TEVE_COLETA"]||"—",
    data: r["DATA"]
  }));
}
function uniq(field){ return [...new Set(DATA.map(d=>d[field]).filter(v=>v && v!=="—"))].sort(); }
function populateSelect(id, values){
  const sel = document.getElementById(id);
  const current = sel.value;
  const emptyLabel = sel.dataset.empty || "Todos";
  sel.innerHTML = `<option value="">${emptyLabel}</option>`;
  values.forEach(v=>{ const o=document.createElement("option"); o.value=v; o.textContent=v; sel.appendChild(o); });
  if(values.includes(current)) sel.value = current;
}
function populateFilters(){
  populateSelect("f-resp", uniq("resp"));
  populateSelect("f-subreg", uniq("subreg"));
  populateSelect("f-estacao", uniq("estacao"));
  populateSelect("f-statuscoleta", uniq("statusColeta"));
  populateSelect("f-risco", uniq("risco"));
  dopPreencherLista(); dopAtualizarRotulo();
  const campos = { resp:"resp", subreg:"subreg", cidade:"cidade", estacao:"estacao", statuscoleta:"statusColeta", risco:"risco" };
  FILTROS_TOPO.forEach(k=>{
    const valores = k==="estacao" ? estacoesDaSub() : uniq(campos[k]);
    filters[k] = filters[k].filter(v=>valores.includes(v)); // tira o que não existe mais
    msRender(k, valores);
  });
}
// Estações que aparecem no filtro: só as das sub-regionais marcadas
// (nenhuma marcada = todas). Ao trocar a sub-regional, tira da seleção
// as estações que não são dela.
function estacoesDaSub(){
  const subs = filters.subreg || [];
  return [...new Set(DATA.filter(d=>!subs.length || subs.includes(d.subreg)).map(d=>d.estacao).filter(v=>v && v!=="—"))].sort();
}
function atualizarEstacoesPelaSub(){
  const valores = estacoesDaSub();
  filters.estacao = filters.estacao.filter(v=>valores.includes(v));
  msRender("estacao", valores);
}
// ---------- Filtro com seleção múltipla (caixinhas) ----------
// Substitui visualmente cada <select id="f-..."> por um botão que abre uma
// lista com caixinhas. Dá pra marcar 1, vários ou nenhum (= Todos).
function msTexto(k){
  const sel = document.getElementById("f-"+k);
  const vazio = (k==="cidade" || k==="estacao") ? "Todas" : "Todos";
  const v = filters[k];
  if(!v.length) return vazio;
  if(v.length===1) return v[0];
  return v.length + " selecionados";
}
function msRender(k, valores){
  const sel = document.getElementById("f-"+k); if(!sel) return;
  sel.style.display = "none";
  let box = document.getElementById("ms-"+k);
  if(!box){
    box = document.createElement("div");
    box.className = "ms"; box.id = "ms-"+k;
    box.innerHTML = `<button type="button" class="ms-btn"><span class="ms-txt"></span><span class="ms-seta">▾</span></button><div class="ms-painel"></div>`;
    sel.parentNode.insertBefore(box, sel.nextSibling);
    box.querySelector(".ms-btn").addEventListener("click", ev=>{
      ev.stopPropagation();
      const aberto = box.classList.contains("aberto");
      document.querySelectorAll(".ms.aberto").forEach(m=>m.classList.remove("aberto"));
      if(!aberto){ box.classList.add("aberto"); const b = box.querySelector(".ms-busca"); if(b) b.focus(); }
    });
    box.querySelector(".ms-painel").addEventListener("click", ev=> ev.stopPropagation());
  }
  box.dataset.valores = JSON.stringify(valores);
  const painel = box.querySelector(".ms-painel");
  const busca = valores.length > 8 ? `<input class="ms-busca" placeholder="Buscar…">` : "";
  painel.innerHTML = `${busca}
    <div class="ms-acoes"><a data-a="todos">Marcar todos</a><a data-a="limpar">Limpar</a></div>
    <div class="ms-lista">${valores.map(v=>`<label class="ms-op"><input type="checkbox" value="${esc(v)}" ${filters[k].includes(v)?"checked":""}><span>${esc(v)}</span></label>`).join("")}</div>`;
  painel.querySelectorAll(".ms-op input").forEach(cb=> cb.addEventListener("change", ()=>{
    filters[k] = [...painel.querySelectorAll(".ms-op input:checked")].map(c=>c.value);
    if(k==="subreg") atualizarEstacoesPelaSub();
    msAtualizar(k); renderAll();
  }));
  painel.querySelectorAll(".ms-acoes a").forEach(a=> a.addEventListener("click", ()=>{
    // "Marcar todos" marca só os visíveis (respeita a busca)
    const vis = [...painel.querySelectorAll(".ms-op")].filter(o=>o.style.display!=="none").map(o=>o.querySelector("input"));
    if(a.dataset.a==="todos") vis.forEach(c=>c.checked=true); else painel.querySelectorAll(".ms-op input").forEach(c=>c.checked=false);
    filters[k] = [...painel.querySelectorAll(".ms-op input:checked")].map(c=>c.value);
    if(k==="subreg") atualizarEstacoesPelaSub();
    msAtualizar(k); renderAll();
  }));
  const b = painel.querySelector(".ms-busca");
  if(b) b.addEventListener("input", ()=>{
    const q = b.value.trim().toLowerCase();
    painel.querySelectorAll(".ms-op").forEach(o=> o.style.display = o.textContent.toLowerCase().includes(q) ? "" : "none");
  });
  msAtualizar(k);
}
function msAtualizar(k){
  const box = document.getElementById("ms-"+k); if(!box) return;
  box.querySelector(".ms-txt").textContent = msTexto(k);
  box.classList.toggle("ativo", filters[k].length>0);
  box.title = filters[k].join(", ");
  document.dispatchEvent(new CustomEvent("filtros-mudaram"));
}
document.addEventListener("click", ()=> document.querySelectorAll(".ms.aberto").forEach(m=>m.classList.remove("aberto")));
function setLiveStatus(ok, message){
  const dot = document.getElementById("live-dot");
  const chip = document.getElementById("update-chip");
  dot.classList.toggle("stale", !ok);
  chip.lastChild.textContent = " " + message;
}
// Busca dados via <iframe> escondido + postMessage, em vez de
// fetch() ou JSONP. O Web App do Apps Script fica restrito a
// "Qualquer pessoa dentro da Shopee Mobile" (o Workspace não libera
// "Anyone" público). Tanto fetch() quanto JSONP (tag <script>)
// cross-origin acabam bloqueados pelo Chrome (proteção "ORB") quando
// a resposta passa pelo redirecionamento interno do Google. Um
// <iframe> é uma navegação de página normal — não sofre esse
// bloqueio — e a própria página carregada dentro dele (ver
// WebApp.gs) manda os dados de volta via postMessage.
function fetchViaIframe(url, timeoutMs){
  return new Promise((resolve, reject) => {
    const iframe = document.createElement("iframe");
    iframe.style.display = "none";
    let settled = false;
    let timer;
    // rid identifica esta chamada específica — evita que duas buscas
    // concorrentes (ex: dados principais + histórico, disparadas quase
    // ao mesmo tempo) acabem resolvendo com a resposta uma da outra.
    const rid = "r" + Date.now() + "_" + Math.random().toString(36).slice(2);
    function onMessage(ev){
      if(!ev.data || ev.data.source !== "bi-operacional-shopee") return;
      if(ev.data.rid !== rid) return;
      if(settled) return;
      settled = true;
      cleanup();
      if(ev.data.ok) resolve(ev.data.payload);
      else reject(new Error(ev.data.error || "Erro desconhecido ao buscar dados"));
    }
    function cleanup(){
      window.removeEventListener("message", onMessage);
      if(iframe.parentNode) iframe.parentNode.removeChild(iframe);
      clearTimeout(timer);
    }
    window.addEventListener("message", onMessage);
    timer = setTimeout(() => {
      if(settled) return;
      settled = true;
      cleanup();
      reject(new Error("Tempo esgotado ao buscar dados. Confira se você está logada com sua conta @shopee.com."));
    }, timeoutMs || 20000);
    iframe.onerror = () => {
      if(settled) return;
      settled = true;
      cleanup();
      reject(new Error("Falha ao carregar o iframe de dados"));
    };
    const sep = url.indexOf("?") >= 0 ? "&" : "?";
    iframe.src = url + sep + "embed=1&rid=" + rid + "&_=" + Date.now();
    document.body.appendChild(iframe);
  });
}
// ==================== ANIMAÇÃO DE CARREGAMENTO ====================
// Mascote animado (icons/carregando.gif). Some sozinho quando os dados
// chegam, porque o conteúdo da área é substituído pelo resultado.
function loaderHtml(texto){
  return `<div class="loader-anim" role="status">
    <img class="loader-gif" src="carregando.gif" alt="" width="110" height="142" onerror="this.outerHTML='&lt;span class=&quot;spinner&quot;&gt;&lt;/span&gt;'">
    <div class="loader-txt">${texto}</div>
  </div>`;
}
async function loadData(showOverlay){
  const overlay = document.getElementById("loading-overlay");
  const banner = document.getElementById("error-banner");
  if(showOverlay) overlay.style.display = "flex";
  try {
    if(API_URL.indexOf("COLOQUE_AQUI") !== -1){
      throw new Error("API_URL ainda não configurada em script.js");
    }
    // 60 s e uma 2ª tentativa: logo depois de publicar uma versão nova, ou com
    // várias abas buscando dados ao mesmo tempo, o Apps Script pode demorar
    let json;
    try{ json = await fetchViaIframe(API_URL, 60000); }
    catch(e1){ if(/Tempo esgotado/.test(e1.message)) json = await fetchViaIframe(API_URL, 60000); else throw e1; }
    const rows = Array.isArray(json) ? json : (json.rows || []);
    DATA = normalizeRows(rows);
    applySameDay();
    banner.style.display = "none";
    populateFilters();
    renderAll();
    const stamp = json.updatedAt ? fmtDate(json.updatedAt) : new Date().toLocaleTimeString("pt-BR");
    setLiveStatus(true, "Sincronizado às " + stamp);
    if(!Array.isArray(json)) histPreencherDias(json.diasSalvos);
  } catch(err){
    console.error(err);
    banner.style.display = "block";
    banner.textContent = "⚠ Não foi possível atualizar os dados agora (" + err.message + "). " + (DATA.length ? "Mostrando a última versão carregada." : "Confira a API_URL em script.js.");
    setLiveStatus(false, "Falha na sincronização");
    if(DATA.length){ populateFilters(); renderAll(); }
  } finally {
    overlay.style.display = "none";
  }
}
// ==================== BASE SALVA POR DIA (filtro "Data") ====================
// O Apps Script (HistoricoBase.gs) grava uma cópia da BASE_TRATADA por dia.
// O filtro "Data" do topo troca os dados ao vivo pela cópia do dia escolhido
// (?tipo=basedia&dia=yyyy-MM-dd). Vale para as abas que usam a BASE_TRATADA:
// Resumo Geral, Desempenho por Agência, Detalhe da Agência e Base de Dados.
// Same Day, Lead Time, Análise de Backlog, Pagamentos e Histórico
// Pós-Fechamento têm data/fonte própria e não mudam com esse filtro.
let HIST_DIA = "";        // "" = ao vivo; "yyyy-MM-dd" = vendo a cópia desse dia
let SD_MAP_VIVO = null;   // Same Day ao vivo, guardado enquanto um dia salvo está aberto
let SD_INFO_VIVO = null;
const HIST_DIAS_SEMANA = ["dom","seg","ter","qua","qui","sex","sáb"];
function histRotuloDia(iso){
  const p = String(iso).split("-");
  const d = new Date(Date.UTC(+p[0], +p[1]-1, +p[2]));
  return p[2]+"/"+p[1]+"/"+p[0] + (isNaN(d) ? "" : " (" + HIST_DIAS_SEMANA[d.getUTCDay()] + ")");
}
function histHora(iso){
  const d = new Date(iso);
  return (!iso || isNaN(d)) ? "" : d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
}
let HIST_DIAS = [];       // dias que têm base gravada: ["2026-10-07","2026-10-06",...]
// Data de hoje no relógio de quem está vendo o painel ("yyyy-MM-dd").
function histHoje(){
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
}
// Campo "Data" (calendário, igual aos de Same Day/Lead Time). Mostra a data
// de hoje enquanto o painel está ao vivo; escolher outro dia abre a base
// gravada daquele dia. O calendário fica limitado do dia mais antigo gravado
// até hoje.
function histPreencherDias(dias){
  HIST_DIAS = (Array.isArray(dias) ? dias : []).map(x=>x && x.dia).filter(Boolean).sort().reverse();
  histAjustarCampo();
  try{ if(DATA && DATA.length) renderKpis("kpi-grid", kpiCardsPrimary(CURRENT_ROWS || filtered())); }catch(e){}
}
function histAjustarCampo(){
  const inp = document.getElementById("f-data"); if(!inp) return;
  const hoje = histHoje();
  inp.max = hoje;
  inp.min = HIST_DIAS.length ? HIST_DIAS[HIST_DIAS.length-1] : hoje;
  inp.value = HIST_DIA || hoje;
  inp.title = HIST_DIAS.length
    ? "Dias com base gravada: " + HIST_DIAS.map(fmtDiaBR).join(", ")
    : "Ainda não há dias gravados — o histórico começa quando o HistoricoBase.gs for ativado no Apps Script.";
}
function histFaixa(json){
  const el = document.getElementById("hist-banner"); if(!el) return;
  if(!HIST_DIA){ el.style.display = "none"; el.innerHTML = ""; return; }
  const hora = histHora(json && json.salvoEm);
  el.innerHTML = "📅 Você está vendo a <b>base salva de " + histRotuloDia(HIST_DIA) + "</b>"
    + (hora ? " (gravada às " + hora + ")" : "")
    + ". Vale para Resumo Geral, Desempenho por Agência, Detalhe da Agência e Base de Dados — as outras abas têm data própria. "
    + '<span id="hist-voltar" style="color:var(--brand);font-weight:700;cursor:pointer;white-space:nowrap;">Voltar para hoje</span>';
  el.style.display = "block";
  const v = document.getElementById("hist-voltar");
  if(v) v.addEventListener("click", histVoltarAoVivo);
}
async function loadBaseDia(dia){
  const overlay = document.getElementById("loading-overlay");
  const banner = document.getElementById("error-banner");
  // Sem base gravada para esse dia: avisa na hora, sem ir ao Apps Script.
  if(HIST_DIAS.indexOf(dia) === -1){
    banner.style.display = "block";
    banner.textContent = HIST_DIAS.length
      ? "⚠ Não há base gravada para " + histRotuloDia(dia) + ". Dias disponíveis: " + HIST_DIAS.map(fmtDiaBR).join(", ") + "."
      : "⚠ Ainda não há nenhum dia gravado. O histórico começa quando o hbSalvarBaseDoDia rodar no Apps Script (e a nova versão do Web App for publicada).";
    histAjustarCampo();
    return;
  }
  if(overlay) overlay.style.display = "flex";
  try{
    const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
    const json = await fetchViaIframe(API_URL + sep + "tipo=basedia&dia=" + encodeURIComponent(dia), 60000);
    if(json && json.erro) throw new Error(json.erro);
    if(!json || !json.cols || !Array.isArray(json.rows) || Array.isArray(json)) throw new Error("resposta sem dados — confira se o HistoricoBase.gs e o webapp.gs novos foram publicados");
    const rows = json.rows.map(r=>{ const o={}; json.cols.forEach((c,i)=>o[c]=r[i]); return o; });
    // guarda o Same Day ao vivo só na 1ª vez que sai do "ao vivo"
    if(!HIST_DIA){ SD_MAP_VIVO = SD_MAP; SD_INFO_VIVO = SD_INFO; }
    HIST_DIA = dia;
    DATA = normalizeRows(rows);
    // Same Day que o painel mostrava naquele dia (gravado junto com a base)
    const sd = json.sd;
    if(sd && sd.cols && sd.rows){
      const map = {};
      sd.rows.forEach(r=>{ const o={}; sd.cols.forEach((c,i)=>o[c]=r[i]); map[dopKey(o.id)] = {outDia:o.outD, sdDia:o.sdD, outSem:o.outS, sdSem:o.sdS, inbDia:o.inbD, posColDia:o.posColD}; });
      SD_MAP = map;
      SD_INFO = { refDia: sd.refDia, semana: sd.semana, dias: sd.dias || [] };
      applySameDay();
    } else {
      SD_MAP = null; SD_INFO = null; // sem Same Day gravado: usa as colunas da própria base
    }
    banner.style.display = "none";
    populateFilters();
    renderAll();
    const hora = histHora(json.salvoEm);
    setLiveStatus(true, "Base salva de " + fmtDiaBR(dia) + (hora ? " · " + hora : ""));
    histFaixa(json);
    histAjustarCampo();
  } catch(err){
    console.error(err);
    banner.style.display = "block";
    banner.textContent = "⚠ Não foi possível abrir a base de " + histRotuloDia(dia) + " (" + err.message + ").";
    histAjustarCampo(); // volta o campo para o que está de fato na tela
  } finally {
    if(overlay) overlay.style.display = "none";
  }
}
// ==================== % FIFO D-1 (card do Resumo Geral) ====================
// Fonte: base do Daily OPS (planilha "Backup:PUDO | Relatórios OPS", aba
// "PUDO | OPS Reg4") via ?tipo=fifo&dia=yyyy-MM-dd (FifoDia.gs), que traz por
// DOP o outbound do dia e os pacotes sem FIFO.
//   % FIFO = 1 − (pacotes sem FIFO ÷ outbound)
// D-1 = dia de calendário anterior ao que está na tela (hoje, ou o dia
// escolhido no filtro Data). Só entram as agências que estão na tela.
// (Antes usava a base da Análise WBR, mas ela só recebe o outbound do dia
// depois — o D-1 ficava "sem outbound".)
const FD = { dados:{}, pend:{}, erro:{} };   // por dia
function fdDiaD1(){
  const p = (HIST_DIA || histHoje()).split("-");
  return new Date(Date.UTC(+p[0], +p[1]-1, +p[2]-1)).toISOString().slice(0,10);
}
function fdCarregar(dia, forcar){
  if(FD.pend[dia] || (!forcar && (FD.dados[dia] || FD.erro[dia]))) return;
  FD.pend[dia] = true;
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  const redesenhar = ()=>{ try{ if(DATA && DATA.length){ const r = CURRENT_ROWS || filtered(); renderKpis("kpi-grid", kpiCardsPrimary(r)); renderKpis("kpi-grid-extra", kpiCardsSecondary(r)); } }catch(e){} };
  fetchViaIframe(API_URL + sep + "tipo=fifo&dia=" + encodeURIComponent(dia), 90000).then(json=>{
    if(json && json.erro) throw new Error(json.erro);
    if(!json || !json.cols || !Array.isArray(json.rows)) throw new Error("resposta sem dados — confira se o FifoDia.gs e a rota ?tipo=fifo do webapp.gs foram publicados");
    const m = new Map();
    json.rows.forEach(r=>{ m.set(dopKey(r[0]), {dop:String(r[0]), out:+r[1]||0, sem:+r[2]||0, mis:+r[3]||0, inb:+r[4]||0}); });
    FD.dados[dia] = { m, em: json.atualizadoEm || "" }; delete FD.erro[dia];
  }).catch(err=>{
    console.error("FIFO D-1:", err);
    if(!FD.dados[dia]) FD.erro[dia] = err.message || "erro";
  }).finally(()=>{ delete FD.pend[dia]; redesenhar(); });
}
// o D-1 de hoje só fecha durante a manhã: busca de novo a cada 30 min
setInterval(()=>{ if(!document.hidden && !HIST_DIA) fdCarregar(fdDiaD1(), true); }, 30 * 60 * 1000);
function kpiCardFifoD1(rows){
  const dia = fdDiaD1();
  const label = "% FIFO (D-1 · " + fmtDiaBR(dia) + ")";
  const d = FD.dados[dia];
  if(!d){
    fdCarregar(dia);
    return FD.erro[dia] ? {label, value:"—", icon:"📅", sub:"não consegui ler a base do Daily OPS", title: FD.erro[dia]}
                        : {label, value:"…", icon:"📅", sub:"carregando…"};
  }
  let out = 0, fora = 0;
  new Set(rows.map(r=>dopKey(r.dop))).forEach(k=>{ const v = d.m.get(k); if(v){ out += v.out; fora += v.sem; } });
  if(!out) return {label, value:"—", icon:"📅", sub:"sem outbound nesse dia na base do Daily OPS"};
  const pct = 1 - fora/out;
  const n = v => Math.round(v).toLocaleString("pt-BR");
  return {label, value: (pct*100).toFixed(1).replace(".",",") + "%", icon:"📅",
    cls: pct>=0.95 ? "" : pct>=0.85 ? "warn" : "crit",
    sub: "sem FIFO <b>" + n(fora) + "</b> de <b>" + n(out) + "</b> pct. (outbound)",
    title: "% de pacotes do outbound do dia anterior dentro do FIFO (base do Daily OPS: PUDO | OPS Reg4)."};
}
function histVoltarAoVivo(){
  if(HIST_DIA){ SD_MAP = SD_MAP_VIVO; SD_INFO = SD_INFO_VIVO; }
  HIST_DIA = "";
  histAjustarCampo();
  histFaixa(null);
  loadData(true);
}
(function(){
  const inp = document.getElementById("f-data"); if(!inp) return;
  inp.value = histHoje(); inp.max = histHoje();
  inp.addEventListener("change", e=>{
    const dia = e.target.value;
    // campo limpo ou a data de hoje = painel ao vivo
    if(!dia || dia === histHoje()){ if(HIST_DIA) histVoltarAoVivo(); else histAjustarCampo(); return; }
    if(dia === HIST_DIA) return;
    loadBaseDia(dia);
  });
})();
// "Atualizar agora" = recarregar o painel inteiro, como o Ctrl+Shift+R:
// baixa de novo os arquivos do site (ignorando o cache do navegador) e
// recarrega a página, que então busca todos os dados outra vez.
async function atualizarTudo(){
  const overlay = document.getElementById("loading-overlay");
  if(overlay) overlay.style.display = "flex";
  const arquivos = [location.href.split("#")[0], "script.js", "style.css", "carregando.gif"];
  try{
    // cache:"reload" força buscar na rede e já atualiza a cópia guardada pelo navegador
    await Promise.all(arquivos.map(u => fetch(u, { cache: "reload" }).catch(()=>null)));
  } catch(e){ /* sem internet etc.: recarrega mesmo assim */ }
  location.reload();
}
document.getElementById("refresh-btn").addEventListener("click", atualizarTudo);
// ==================== SAME DAY (base "Backup:PUDO | Relatórios OPS") ====================
// O % Same Day da BASE_TRATADA não batia com o Data Studio "Daily OPS".
// Agora vem da mesma base do Data Studio (aba "PUDO | OPS Reg4"), via
// ?tipo=sameday no Apps Script (SameDay.gs). Regra igual ao Data Studio:
// SOMA(Outbound Same Day) / SOMA(Outbound) — ponderado por volume.
let SD_MAP = null;      // { "1722": {outDia, sdDia, outSem, sdSem}, ... }
let SD_INFO = null;     // { refDia, semana, dias }
let SD_ROWS = [];       // uma linha por DOP (aba Same Day — data escolhida no calendário)
let SD_SEC_INFO = null; // { refDia, semana, dias, diasDisponiveis... } da aba Same Day
let SD_TREND = [];      // dia × station × responsável (gráfico de evolução)
function dopKey(v){ return String(v==null?"":v).replace(/\D/g,""); }
function applySameDay(){
  if(!SD_MAP) return;
  DATA.forEach(d=>{
    const m = SD_MAP[dopKey(d.dop)];
    d.sdOutDia = m ? m.outDia : 0; d.sdSdDia = m ? m.sdDia : 0;
    d.sdOutSem = m ? m.outSem : 0; d.sdSdSem = m ? m.sdSem : 0;
    d.sdInbDia = m ? (m.inbDia||0) : 0; d.sdPosColDia = m ? (m.posColDia||0) : 0;
    d.sameDayFlag = d.sdOutDia ? d.sdSdDia / d.sdOutDia : 0;
    d.sameDaySemana = d.sdOutSem ? d.sdSdSem / d.sdOutSem : 0;
    d.temSameDay = d.sdOutSem > 0;
  });
}
async function loadSameDay(){
  try{
    const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
    const json = await fetchViaIframe(API_URL + sep + "tipo=sameday", 90000);
    const map = {};
    if(json.cols && json.rows){
      // formato novo (v3): linhas compactas + colunas
      json.rows.forEach(r=>{ const o={}; json.cols.forEach((c,i)=>o[c]=r[i]); map[dopKey(o.id)] = {outDia:o.outD, sdDia:o.sdD, outSem:o.outS, sdSem:o.sdS, inbDia:o.inbD, posColDia:o.posColD}; });
    } else {
      (json.dops || []).forEach(r=>{ map[dopKey(r.id)] = r; });
    }
    const infoVivo = { refDia: json.refDia, semana: json.semana, dias: json.dias || [] };
    if(HIST_DIA){
      // um dia salvo está aberto: só guarda o ao vivo pra quando voltar
      SD_MAP_VIVO = map; SD_INFO_VIVO = infoVivo;
    } else {
      SD_MAP = map;
      SD_INFO = infoVivo;
      applySameDay();
      if(DATA.length) renderAll();
    }
    // a aba Same Day abre no último dia; se a pessoa já escolheu outra data
    // no calendário, mantém a escolha dela
    if(!sdView.ini){ sdAplicarDadosSecao(json); }
    sdInitFiltros();
    renderSameDaySection();
  } catch(err){
    console.error("Same Day:", err);
    const sub = document.getElementById("sd-subtitle");
    if(sub) sub.textContent = "— não foi possível carregar agora (" + err.message + ")";
  }
}
// Soma ponderada (igual Data Studio) para um conjunto de DOPs
function sameDayPonderado(rows, tipo){
  let o=0, s=0;
  rows.forEach(d=>{
    if(tipo==="dia"){ o+=d.sdOutDia||0; s+=d.sdSdDia||0; }
    else { o+=d.sdOutSem||0; s+=d.sdSdSem||0; }
  });
  return o ? s/o : 0;
}
function fmtDiaBR(iso){ if(!iso) return ""; const p=String(iso).split("-"); return p[2]+"/"+p[1]; }
// ==================== HISTÓRICO — INBOUND PÓS-FECHAMENTO ====================
// Carregado sob demanda (só quando a aba "Histórico Pós-Fechamento" é aberta
// pela primeira vez), pra não pesar a busca automática de 5 em 5 minutos.
let HIST_DATA = [];
let HIST_LOADED = false;
let HIST_SELECTED_DOP = null;
let HIST_MODE = "dia"; // "dia" | "semana"
let HIST_SELECTED_PERIOD = null; // chave do dia (YYYY-MM-DD) ou da semana, conforme HIST_MODE
let HIST_SHOW_ALL = false; // false = só Top 10, true = lista completa (toggle "Ver todas")
let HIST_RANKING_COMPLETO = []; // último ranking calculado (sem corte de Top 10) — usado pela busca por DOP
let HIST_DOP_FILTRO = null; // quando setado (busca por DOP confirmada), a lista mostra só esse DOP
async function loadHistorico(){
  const tableEl = document.getElementById("table-historico");
  if(tableEl) tableEl.innerHTML = loaderHtml('Carregando histórico… (pode levar até um minuto, a base é grande)');
  try{
    const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
    // Timeout bem maior que o dos dados principais: a aba "Dados por Dia" tem
    // quase 100 mil linhas — confirmado no log do Apps Script que a busca
    // pode levar uns 56s. Damos bastante folga acima disso.
    const json = await fetchViaIframe(API_URL + sep + "tipo=historico", 90000);
    HIST_DATA = Array.isArray(json) ? json : (json.historico || []);
    HIST_LOADED = true;
    HIST_SELECTED_PERIOD = null;
    populateHistoricoPeriodos();
    renderHistoricoRanking();
  } catch(err){
    console.error(err);
    if(tableEl) tableEl.innerHTML = '<div class="empty-state">Não foi possível carregar o histórico agora (' + err.message + ').</div>';
  }
}
// Só considera, no histórico, os DOPs que estão dentro do escopo ATUAL —
// ou seja, já passando pelos filtros do topo (Responsável, Estação,
// Sub-Regional...). Antes usava DATA (a base inteira, sem filtro nenhum),
// por isso escolher uma Estação lá em cima não mudava nada aqui. A aba
// "Dados por Dia" também tem registros de fora da sua carteira, que esse
// mesmo filtro já deixa de fora.
function historicoFiltradoPorEscopo(){
  const escopoAtual = filtered();
  return HIST_DATA.filter(h => escopoAtual.some(d=>String(d.dop)===String(h.dop)));
}
// Agrupa o histórico (já filtrado pro escopo) por DOP, cada série
// ordenada por data crescente — pronta pra virar linha do gráfico.
function historicoPorDop(){
  const porDop = {};
  historicoFiltradoPorEscopo().forEach(h=>{
    if(!porDop[h.dop]) porDop[h.dop] = [];
    porDop[h.dop].push(h);
  });
  Object.values(porDop).forEach(arr=> arr.sort((a,b)=> new Date(a.data)-new Date(b.data)));
  return porDop;
}
// FIX (01/09/2026): esta função é usada tanto para rotular DIAS
// (recebe uma string "YYYY-MM-DD", sem horário) quanto para rotular
// pontos do gráfico de evolução (recebe um ISO completo, com horário).
// Sem "timeZone: 'UTC'", o toLocaleDateString exibia a data no fuso
// do NAVEGADOR de quem está vendo o painel. Para uma string
// "YYYY-MM-DD" (interpretada pelo JS como meia-noite UTC), isso fazia
// o rótulo "voltar" um dia inteiro em qualquer fuso negativo — como o
// horário de Brasília (UTC-3) — porque meia-noite UTC já é a noite
// anterior aqui. Resultado: o seletor "DIA" mostrava, por exemplo,
// "30/08" no texto para uma opção cujo valor real era "2026-08-31",
// fazendo o painel exibir os números de segunda-feira como se fossem
// de domingo. Forçar timeZone: "UTC" faz o rótulo sempre bater com a
// mesma data (UTC) usada para montar a chave em dateKey(), então o
// texto exibido nunca mais desalinha do valor selecionado — e não
// muda em nada os rótulos que já vinham de um ISO com horário (como
// os do gráfico de evolução), que já caíam no dia certo.
function fmtDateShort(iso){
  const d = new Date(iso);
  if(isNaN(d)) return iso;
  return d.toLocaleDateString("pt-BR", {day:"2-digit", month:"2-digit", timeZone:"UTC"});
}
function dateKey(iso){
  const d = new Date(iso);
  if(isNaN(d)) return iso;
  return d.toISOString().slice(0,10);
}
// Preenche o seletor de período (dias ou semanas disponíveis no histórico
// carregado), mantendo a seleção atual se ela ainda existir na lista.
function populateHistoricoPeriodos(){
  const escopo = historicoFiltradoPorEscopo();
  const sel = document.getElementById("historico-period-select");
  const label = document.getElementById("historico-period-label");
  if(!sel) return;
  if(HIST_MODE === "dia"){
    if(label) label.textContent = "Dia";
    const dias = [...new Set(escopo.map(h=>dateKey(h.data)))].sort().reverse();
    sel.innerHTML = dias.map(k=>`<option value="${k}">${fmtDateShort(k)}</option>`).join("");
    if(!dias.includes(HIST_SELECTED_PERIOD)) HIST_SELECTED_PERIOD = dias[0] || null;
  } else {
    if(label) label.textContent = "Semana";
    const semanas = [...new Set(escopo.map(h=>h.semana).filter(Boolean))].sort().reverse();
    sel.innerHTML = semanas.map(s=>`<option value="${s}">Semana ${s}</option>`).join("");
    if(!semanas.includes(HIST_SELECTED_PERIOD)) HIST_SELECTED_PERIOD = semanas[0] || null;
  }
  sel.value = HIST_SELECTED_PERIOD || "";
}
document.querySelectorAll("#historico-mode-pills .pill").forEach(p=>{
  p.addEventListener("click", ()=>{
    if(p.dataset.mode === HIST_MODE) return;
    document.querySelectorAll("#historico-mode-pills .pill").forEach(x=>x.classList.remove("active"));
    p.classList.add("active");
    HIST_MODE = p.dataset.mode;
    HIST_SELECTED_PERIOD = null;
    if(HIST_LOADED){ populateHistoricoPeriodos(); renderHistoricoRanking(); }
  });
});
const histPeriodSelect = document.getElementById("historico-period-select");
if(histPeriodSelect) histPeriodSelect.addEventListener("change", e=>{
  HIST_SELECTED_PERIOD = e.target.value;
  renderHistoricoRanking();
});
// Ranking Top 10 do período selecionado (um dia específico, ou a soma da
// semana selecionada). "% Impacto" = fatia dessa agência dentro do total
// de pós-fechamento de TODAS as agências no período (não o total da
// própria agência) — mesma lógica da planilha "INBOUND APOS FECHAMENTO"
// que serviu de referência pro visual deste ranking.
function renderHistoricoRanking(){
  const escopo = historicoFiltradoPorEscopo();
  const linhasPeriodo = HIST_MODE === "dia"
    ? escopo.filter(h => dateKey(h.data) === HIST_SELECTED_PERIOD)
    : escopo.filter(h => h.semana === HIST_SELECTED_PERIOD);
  const porDopPeriodo = {};
  linhasPeriodo.forEach(h=>{
    if(!porDopPeriodo[h.dop]) porDopPeriodo[h.dop] = 0;
    porDopPeriodo[h.dop] += num(h.valor);
  });
  // Total do período = soma de TODAS as agências (não só o Top 10), pra
  // o % de cada agência refletir o peso real dela no total do período.
  const totalPeriodo = Object.values(porDopPeriodo).reduce((a,b)=>a+b, 0);
  // Só entra no ranking quem realmente recebeu pacote depois do fechamento
  // nesse período (valor > 0) — agência zerada não é "ranking", é ruído
  // (e inflava a lista "Ver todas" com dezenas de linhas sem barra nenhuma).
  const rankingCompleto = Object.keys(porDopPeriodo).map(dop=>{
    const info = DATA.find(d=>String(d.dop)===String(dop));
    const valor = porDopPeriodo[dop];
    return {
      dop,
      agencia: info ? info.agencia : "—",
      resp: info ? info.resp : "—",
      valor,
      pct: totalPeriodo > 0 ? (valor/totalPeriodo) : 0
    };
  }).filter(l=>l.valor > 0).sort((a,b)=>b.valor-a.valor);
  HIST_RANKING_COMPLETO = rankingCompleto;
  const el = document.getElementById("table-historico");
  if(!el) return;
  // Busca por DOP confirmada (HIST_DOP_FILTRO setado em buscarHistoricoDop):
  // mostra SÓ essa agência, em vez da lista inteira — com um link pra
  // voltar ao ranking completo.
  if(HIST_DOP_FILTRO){
    const posicao = rankingCompleto.findIndex(l=>String(l.dop)===String(HIST_DOP_FILTRO));
    const voltar = '<div class="hist-rank-toggle" data-action="clear-dop-filter">← Ver ranking completo</div>';
    if(posicao < 0){
      el.innerHTML = '<div class="empty-state">DOP ' + HIST_DOP_FILTRO + ' não recebeu pacotes pós-fechamento nesse período/filtro.</div>' + voltar;
      const clearEl1 = el.querySelector('[data-action="clear-dop-filter"]');
      if(clearEl1) clearEl1.addEventListener("click", limparBuscaHistoricoDop);
      return;
    }
    const l = rankingCompleto[posicao];
    const maxValorFiltro = Math.max(...rankingCompleto.map(x=>x.valor), 1);
    const linha = `
      <div class="hist-rank-row row-selected" data-dop="${l.dop}">
        <div class="rank-num">${posicao+1}</div>
        <div class="hist-rank-label">${l.agencia}<span class="hist-rank-sub">DOP ${l.dop} · ${l.resp}</span></div>
        <div class="hbar-track"><div class="hbar-fill" style="width:${(l.valor/maxValorFiltro*100).toFixed(1)}%;background:var(--brand)"></div></div>
        <div class="hist-rank-val">${l.valor.toLocaleString("pt-BR")}</div>
        <div class="hist-rank-pct">${pct0(l.pct)}</div>
      </div>`;
    el.innerHTML = '<div class="hist-rank-rows">' + linha + '</div>' + voltar;
    const clearEl = el.querySelector('[data-action="clear-dop-filter"]');
    if(clearEl) clearEl.addEventListener("click", limparBuscaHistoricoDop);
    selecionarHistoricoDop(l.dop);
    return;
  }
  // Por padrão só o Top 10 (pra não repetir aquele scroll gigante da
  // página inteira); "Ver todas" alterna pra lista completa, com um
  // scroll PRÓPRIO e limitado, só dentro do card — não força a página
  // toda a rolar de novo.
  const ranking = HIST_SHOW_ALL ? rankingCompleto : rankingCompleto.slice(0,10);
  if(!rankingCompleto.length){
    el.innerHTML = '<div class="empty-state">Sem dados de histórico para o período selecionado.</div>';
    return;
  }
  // Escala das barras sempre pelo maior valor do período inteiro (não só
  // do que está visível), pra não "pular" de tamanho ao expandir/recolher.
  const maxValor = Math.max(...rankingCompleto.map(l=>l.valor), 1);
  // IMPORTANTE: nada de onclick="...(${JSON.stringify(l.dop)})" aqui — como
  // o DOP vem como string, JSON.stringify devolve algo como "7990" (com
  // aspas duplas dentro), e isso quebra o atributo onclick="..." que já usa
  // aspas duplas por fora (o HTML fecha o atributo na primeira aspas que
  // encontra). O clique funcionava só na 1ª linha (chamada direto via JS,
  // não pelo onclick) e falhava silenciosamente em todas as outras. Por
  // isso agora usamos só data-dop + addEventListener, sem montar JS dentro
  // do HTML.
  const linhas = ranking.map((l,i)=>`
    <div class="hist-rank-row${String(l.dop)===String(HIST_SELECTED_DOP)?' row-selected':''}" data-dop="${l.dop}" title="Clique para ver a evolução de ${l.agencia}">
      <div class="rank-num">${i+1}</div>
      <div class="hist-rank-label">${l.agencia}<span class="hist-rank-sub">DOP ${l.dop} · ${l.resp}</span></div>
      <div class="hbar-track"><div class="hbar-fill" style="width:${(l.valor/maxValor*100).toFixed(1)}%;background:var(--brand)"></div></div>
      <div class="hist-rank-val">${l.valor.toLocaleString("pt-BR")}</div>
      <div class="hist-rank-pct">${pct0(l.pct)}</div>
    </div>`).join("");
  const toggle = rankingCompleto.length > 10
    ? `<div class="hist-rank-toggle" data-action="toggle-show-all">${HIST_SHOW_ALL ? "Ver só Top 10" : `Ver todas as ${rankingCompleto.length} agências`}</div>`
    : "";
  el.innerHTML = `<div class="hist-rank-rows${HIST_SHOW_ALL ? " hist-rank-rows-scroll" : ""}">${linhas}</div>${toggle}`;
  el.querySelectorAll(".hist-rank-row").forEach(row=>{
    row.addEventListener("click", ()=> selecionarHistoricoDop(row.dataset.dop));
  });
  const toggleEl = el.querySelector('[data-action="toggle-show-all"]');
  if(toggleEl) toggleEl.addEventListener("click", toggleHistoricoShowAll);
  const aindaExiste = ranking.some(l=>String(l.dop)===String(HIST_SELECTED_DOP));
  selecionarHistoricoDop(aindaExiste ? HIST_SELECTED_DOP : ranking[0].dop);
}
function toggleHistoricoShowAll(){
  HIST_SHOW_ALL = !HIST_SHOW_ALL;
  renderHistoricoRanking();
}
// Busca rápida por número de DOP no ranking (útil com centenas de
// agências, sem precisar clicar em "Ver todas" e catar na mão). Aceita o
// número exato ou o começo dele; se achar, a lista passa a mostrar SÓ essa
// agência (HIST_DOP_FILTRO), com um link "Ver ranking completo" pra voltar.
function buscarHistoricoDop(){
  const input = document.getElementById("historico-dop-input");
  const msgEl = document.getElementById("historico-dop-search-msg");
  if(!input || !msgEl) return;
  const termo = input.value.trim();
  if(!termo){ msgEl.style.display = "none"; HIST_DOP_FILTRO = null; renderHistoricoRanking(); return; }
  const encontrado = HIST_RANKING_COMPLETO.find(l=>String(l.dop)===termo)
    || HIST_RANKING_COMPLETO.find(l=>String(l.dop).startsWith(termo));
  if(!encontrado){
    msgEl.style.display = "block";
    msgEl.textContent = 'Nenhuma agência com DOP "' + termo + '" no período/filtro atual.';
    HIST_DOP_FILTRO = null;
    renderHistoricoRanking();
    return;
  }
  msgEl.style.display = "none";
  HIST_SELECTED_DOP = encontrado.dop;
  HIST_DOP_FILTRO = encontrado.dop;
  renderHistoricoRanking();
}
// Limpa a busca por DOP e volta a mostrar o ranking inteiro (Top 10 / Ver
// todas) — acionado pelo link "← Ver ranking completo".
function limparBuscaHistoricoDop(){
  const input = document.getElementById("historico-dop-input");
  const msgEl = document.getElementById("historico-dop-search-msg");
  if(input) input.value = "";
  if(msgEl) msgEl.style.display = "none";
  HIST_DOP_FILTRO = null;
  renderHistoricoRanking();
}
const histDopInput = document.getElementById("historico-dop-input");
if(histDopInput){
  histDopInput.addEventListener("keydown", e=>{
    if(e.key === "Enter"){ e.preventDefault(); buscarHistoricoDop(); }
  });
  histDopInput.addEventListener("input", ()=>{
    if(!histDopInput.value.trim()){
      const msgEl = document.getElementById("historico-dop-search-msg");
      if(msgEl) msgEl.style.display = "none";
      if(HIST_DOP_FILTRO){ HIST_DOP_FILTRO = null; renderHistoricoRanking(); }
    }
  });
}
function selecionarHistoricoDop(dop){
  HIST_SELECTED_DOP = dop;
  const porDop = historicoPorDop();
  // gráfico só da SEMANA do período escolhido (semana selecionada, ou a semana do dia selecionado)
  const todos = porDop[dop] || [];
  let semana = HIST_MODE === "semana" ? HIST_SELECTED_PERIOD : null;
  if(!semana && HIST_SELECTED_PERIOD){
    const h = HIST_DATA.find(x => dateKey(x.data) === HIST_SELECTED_PERIOD && x.semana);
    if(h) semana = h.semana;
  }
  let serie;
  if(semana) serie = todos.filter(h => String(h.semana) === String(semana));
  else {
    // sem número de semana na base: os 7 dias até o dia escolhido
    const fim = HIST_SELECTED_PERIOD || (todos.length ? dateKey(todos[todos.length-1].data) : "");
    const ini = fim ? new Date(new Date(fim + "T00:00:00Z").getTime() - 6*864e5).toISOString().slice(0,10) : "";
    serie = todos.filter(h => { const k = dateKey(h.data); return k >= ini && k <= fim; });
  }
  const info = DATA.find(d=>String(d.dop)===String(dop));
  document.querySelectorAll("#table-historico .hist-rank-row").forEach(row=> row.classList.remove("row-selected"));
  const rowEl = [...document.querySelectorAll("#table-historico .hist-rank-row")].find(row=>row.dataset.dop===String(dop));
  if(rowEl) rowEl.classList.add("row-selected");
  const card = document.getElementById("historico-chart-card");
  const title = document.getElementById("historico-chart-title");
  if(card) card.style.display = "block";
  if(title) title.textContent = "Evolução diária da semana" + (semana ? " " + semana : "") + " — " + (info ? info.agencia : ("DOP " + dop)) + " (DOP " + dop + ")";
  drawLineChart("historico-chart", serie.map(h=>({label: fmtDateShort(h.data), value: num(h.valor)})));
}
// Gráfico de linha simples em SVG puro (sem lib externa), no mesmo estilo
// visual do resto do painel — usa as mesmas variáveis de tema (funciona em
// modo claro e escuro).
function drawLineChart(svgId, points){
  const svg = document.getElementById(svgId);
  if(!svg) return;
  const W = 900, H = 220, padL = 46, padR = 16, padT = 16, padB = 30;
  svg.setAttribute("viewBox", "0 0 " + W + " " + H);
  if(!points.length){
    svg.innerHTML = `<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="var(--text-muted)" font-size="12">Sem dados no período.</text>`;
    return;
  }
  const values = points.map(p=>p.value);
  const maxV = Math.max(...values, 1);
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const stepX = points.length>1 ? innerW/(points.length-1) : 0;
  const xAt = i => padL + stepX*i;
  const yAt = v => padT + innerH - (v/maxV)*innerH;
  let grid = "";
  const steps = 4;
  for(let s=0; s<=steps; s++){
    const v = maxV * s/steps;
    const y = yAt(v);
    grid += `<line x1="${padL}" y1="${y}" x2="${W-padR}" y2="${y}" stroke="var(--grid)" stroke-width="1"/>`;
    grid += `<text x="${padL-8}" y="${y+3}" text-anchor="end" font-size="10" fill="var(--text-muted)">${Math.round(v).toLocaleString("pt-BR")}</text>`;
  }
  let path = "", area = `M ${xAt(0)} ${yAt(0)} `;
  points.forEach((p,i)=>{
    const x = xAt(i), y = yAt(p.value);
    path += (i===0?"M ":"L ") + x + " " + y + " ";
    area += "L " + x + " " + y + " ";
  });
  area += `L ${xAt(points.length-1)} ${yAt(0)} Z`;
  let dots = "", labels = "";
  const labelEvery = Math.max(1, Math.ceil(points.length/8));
  points.forEach((p,i)=>{
    const x = xAt(i), y = yAt(p.value);
    dots += `<circle cx="${x}" cy="${y}" r="3" fill="var(--brand)"/>`;
    if(i===0 || i===points.length-1 || i%labelEvery===0){
      labels += `<text x="${x}" y="${H-8}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${p.label}</text>`;
    }
  });
  svg.innerHTML = grid +
    `<path d="${area}" fill="var(--brand)" opacity="0.10"/>` +
    `<path d="${path}" fill="none" stroke="var(--brand)" stroke-width="2"/>` +
    dots + labels;
}
const histRefreshBtn = document.getElementById("historico-refresh");
if(histRefreshBtn) histRefreshBtn.addEventListener("click", ()=> loadHistorico());
// ==================== ANÁLISE DE BACKLOG (pacotes arrastados) ====================
// Carregado sob demanda (só quando a aba "Análise de Backlog" é aberta pela
// primeira vez) — mesmo padrão do Histórico. Mostra, por DOP, quantos
// pacotes estão parados em cada dia de aging (D1 até D15), vindo direto das
// abas "Forward", "RR" e "BSC failed" da planilha "Gestão da Rotina | PUDO -
// ELIVAN" via WebApp.gs (?tipo=backlog). D0 ("hoje") não entra — só é
// considerado "arrastado" quem já passou de um dia. O analista (RESPONSÁVEL)
// de cada DOP vem direto dessa planilha (coluna "responsavel") — de
// propósito NÃO cruza com a base principal (BASE_TRATADA) nem com os
// filtros do topo, então essa aba é independente do resto do painel. Cada
// item de BACKLOG_DATA já vem marcado com "frente" (Forward/RR/BSC Failed)
// — a lista é agrupada primeiro por frente, depois por analista dentro de
// cada frente.
let BACKLOG_DATA = [];
let BACKLOG_LOADED = false;
// Ordem fixa de exibição das frentes; uma frente que apareça nos dados mas
// não esteja nessa lista vai pro final, em ordem alfabética.
const BACKLOG_FRENTE_ORDEM = ["Forward", "RR", "BSC Failed"];
function backlogFrenteOrdem(frente){
  const i = BACKLOG_FRENTE_ORDEM.indexOf(frente);
  return i === -1 ? BACKLOG_FRENTE_ORDEM.length : i;
}
// Cor do selo de cada frente — Forward laranja (já era o padrão da seção),
// RR azul (info), BSC Failed vermelho (mais grave, "failed" no nome).
function backlogFrenteBadgeClass(frente){
  if(frente === "RR") return "info";
  if(frente === "BSC Failed") return "serious";
  return "warning"; // Forward (e qualquer frente nova não mapeada)
}
// Chave composta "frente||analista" pros Sets de expandido — evita colisão
// se o mesmo nome de analista aparecer em mais de uma frente.
function backlogGrupoKey(frente, resp){ return frente + "||" + resp; }
// Chaves (frente||analista) com o grupo expandido — persiste entre
// re-renders (filtro digitado, refresh dos dados do topo, botão Atualizar)
// pra não fechar o que a usuária já abriu.
let BACKLOG_EXPANDED = new Set();
// Dentro de um grupo já aberto, a lista de DOPs também começa "em prévia"
// (só os primeiros) — chaves aqui = lista completa mostrada.
let BACKLOG_DOPS_EXPANDED = new Set();
const BACKLOG_DOP_PREVIEW = 6;
// Dentro de cada quadrinho de frente, a lista de analistas também começa
// "em prévia" (mesmo padrão acima, um nível para cima) — frente com o nome
// aqui = lista completa de analistas mostrada, em vez de só os primeiros.
let BACKLOG_FRENTES_EXPANDED = new Set();
const BACKLOG_ANALISTA_PREVIEW = 8;
// Filtros próprios dessa seção (Frente/Regional/Sub-Regional/Analista) —
// independentes dos filtros do topo do painel, porque essa aba usa as
// planilhas de frente direto.
let backlogFilters = { frente:"", regional:"", subregional:"", analista:"", estacao:[] };   // estacao: várias (caixinhas)
function backlogUniq(rows, field){ return [...new Set(rows.map(d=>d[field]).filter(Boolean))].sort(); }
// Mesma lógica em cascata do filtro de Notas Fiscais: cada select só mostra
// as opções que ainda fazem sentido dado o que já foi escolhido nos outros.
function backlogFilteredExcept(exceptKey){
  return BACKLOG_DATA.filter(d =>
    (exceptKey==="frente" || !backlogFilters.frente || d.frente===backlogFilters.frente) &&
    (exceptKey==="regional" || !backlogFilters.regional || d.regional===backlogFilters.regional) &&
    (exceptKey==="subregional" || !backlogFilters.subregional || d.subRegional===backlogFilters.subregional) &&
    (exceptKey==="analista" || !backlogFilters.analista || d.resp===backlogFilters.analista) &&
    (exceptKey==="estacao" || !backlogFilters.estacao.length || backlogFilters.estacao.includes(d.estacao))
  );
}
function populateBacklogFilters(){
  populateSelect("backlog-f-frente", backlogUniq(backlogFilteredExcept("frente"),"frente").sort((a,b)=> backlogFrenteOrdem(a)-backlogFrenteOrdem(b)));
  populateSelect("backlog-f-regional", backlogUniq(backlogFilteredExcept("regional"),"regional"));
  populateSelect("backlog-f-subregional", backlogUniq(backlogFilteredExcept("subregional"),"subRegional"));
  populateSelect("backlog-f-analista", backlogUniq(backlogFilteredExcept("analista"),"resp"));
  backlogMsEstacao(backlogUniq(backlogFilteredExcept("estacao"),"estacao"));
}
// Filtro Station com caixinhas (dá pra marcar várias — analista que olha mais
// de uma station). Mesmo visual do filtro múltiplo do topo; nenhuma = Todas.
function backlogMsEstacao(valores){
  const box = document.getElementById("backlog-ms-estacao"); if(!box) return;
  backlogFilters.estacao = backlogFilters.estacao.filter(v=>valores.includes(v));
  const painel = box.querySelector(".ms-painel");
  if(!box.dataset.ligado){
    box.dataset.ligado = "1";
    box.querySelector(".ms-btn").addEventListener("click", ev=>{
      ev.stopPropagation();
      const aberto = box.classList.contains("aberto");
      document.querySelectorAll(".ms.aberto").forEach(m=>m.classList.remove("aberto"));
      if(!aberto){ box.classList.add("aberto"); const b = box.querySelector(".ms-busca"); if(b) b.focus(); }
    });
    painel.addEventListener("click", ev=> ev.stopPropagation());
  }
  const aplicar = ()=>{
    backlogFilters.estacao = [...painel.querySelectorAll(".ms-op input:checked")].map(c=>c.value);
    backlogMsTexto();
    populateBacklogFilters();
    renderBacklogAnalise(backlogSearchInput ? backlogSearchInput.value : "");
  };
  painel.innerHTML = (valores.length > 8 ? `<input class="ms-busca" placeholder="Buscar station…">` : "")
    + `<div class="ms-acoes"><a data-a="todos">Marcar todas</a><a data-a="limpar">Limpar</a></div>`
    + `<div class="ms-lista">${valores.map(v=>`<label class="ms-op"><input type="checkbox" value="${esc(v)}" ${backlogFilters.estacao.includes(v)?"checked":""}><span>${esc(v)}</span></label>`).join("")}</div>`;
  painel.querySelectorAll(".ms-op input").forEach(cb=> cb.addEventListener("change", aplicar));
  painel.querySelectorAll(".ms-acoes a").forEach(a=> a.addEventListener("click", ()=>{
    const vis = [...painel.querySelectorAll(".ms-op")].filter(o=>o.style.display!=="none").map(o=>o.querySelector("input"));
    if(a.dataset.a==="todos") vis.forEach(c=>c.checked=true); else painel.querySelectorAll(".ms-op input").forEach(c=>c.checked=false);
    aplicar();
  }));
  const b = painel.querySelector(".ms-busca");
  if(b) b.addEventListener("input", ()=>{
    const q = b.value.trim().toLowerCase();
    painel.querySelectorAll(".ms-op").forEach(o=> o.style.display = o.textContent.toLowerCase().includes(q) ? "" : "none");
  });
  backlogMsTexto();
}
function backlogMsTexto(){
  const box = document.getElementById("backlog-ms-estacao"); if(!box) return;
  const v = backlogFilters.estacao;
  box.querySelector(".ms-txt").textContent = !v.length ? "Todas" : v.length===1 ? v[0] : v.length + " selecionadas";
  box.classList.toggle("ativo", v.length>0);
  box.title = v.join(", ");
}
["frente","regional","subregional","analista"].forEach(k=>{
  const elSel = document.getElementById("backlog-f-"+k);
  if(elSel) elSel.addEventListener("change", e=>{
    backlogFilters[k]=e.target.value;
    populateBacklogFilters();
    renderBacklogAnalise(backlogSearchInput ? backlogSearchInput.value : "");
  });
});
async function loadBacklogAnalise(){
  const el = document.getElementById("backlog-list");
  // Igual o Histórico: a aba "Forward" (Backlog OPS) pode ser grande, então
  // avisamos que pode demorar e damos um timeout bem mais folgado que os
  // 30s anteriores (estavam estourando o "Tempo esgotado ao buscar dados").
  if(el) el.innerHTML = loaderHtml('Carregando análise de backlog… (pode levar até um minuto)');
  try{
    const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
    const json = await fetchViaIframe(API_URL + sep + "tipo=backlog", 75000);
    BACKLOG_DATA = Array.isArray(json) ? json : (json.backlog || []);
    BACKLOG_LOADED = true;
    critMontarFifo();
    if(DATA.length) renderAll();
    populateBacklogFilters();
    renderBacklogAnalise(backlogSearchInput ? backlogSearchInput.value : "");
  } catch(err){
    console.error(err);
    if(el) el.innerHTML = '<div class="empty-state">Não foi possível carregar a análise de backlog agora (' + err.message + ').</div>';
  }
}
// "D_1" -> "D1" (só pra exibição)
function diaLabel(chave){
  return chave.replace("D_", "D");
}
// A partir de D3 é considerado crítico (combinado com a usuária) — D1/D2
// ainda não. Soma tudo que for D3 pra cima, de um DOP.
// ==================== MENSAGEM PARA A AGÊNCIA (Análise de Backlog) ====================
// Botão "💬 Mensagem" em cada DOP com pacote em D3+: monta o texto pronto
// (saudação pelo horário, nome da agência, quantos pacotes e há quantos dias),
// que dá pra editar, copiar ou abrir direto no WhatsApp.
const BL_MSG = {
  itens: [],
  guardar(b){ this.itens.push(b); return this.itens.length - 1; },
  texto(b){
    const h = new Date().getHours();
    const saud = h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
    const dias = Object.entries(b.dias||{}).filter(([,q])=>q>0).map(([k])=> +k.replace("D_",""));
    const maisAntigo = dias.length ? Math.max(...dias) : 0;
    const d3 = backlogD3Mais(b);
    const tipo = b.frente && b.frente !== "Forward" ? " (" + b.frente + ")" : "";
    const pac = n => n + (n===1 ? " pacote pendente" : " pacotes pendentes");
    return `${saud}, ${b.agencia}! Tudo bem?\n\n`
      + `Verificamos que em seu sistema consta${d3===1?"":"m"} ${pac(d3)}${tipo} `
      + (d3===1 ? `há ${maisAntigo} dias` : `há 3 dias ou mais` + (maisAntigo > 3 ? `, sendo o mais antigo há ${maisAntigo} dias` : ""))
      + ` (DOP ${b.dop}).\n\n`
      + `Poderia, por favor, nos informar o que ocorreu?\n\nObrigada!`;
  },
  abrir(i){
    const b = this.itens[+i]; if(!b) return;
    this.abrirTexto("💬 Mensagem para " + b.agencia, this.texto(b));
  },
  // janela genérica: usada pela Análise de Backlog e pela aba Pagamentos
  abrirTexto(titulo, texto){
    let m = document.getElementById("bl-msg-modal");
    if(!m){
      m = document.createElement("div"); m.id = "bl-msg-modal";
      m.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px";
      m.innerHTML = `<div class="card" style="max-width:560px;width:100%;margin:0">
        <div class="card-head"><div class="card-title" id="bl-msg-tit">💬 Mensagem para a agência</div><button class="theme-btn" id="bl-msg-x">✕</button></div>
        <textarea id="bl-msg-txt" style="width:100%;min-height:190px;font:inherit;font-size:14px;padding:10px;border-radius:8px;border:1px solid var(--border, #ddd);background:var(--card, #fff);color:inherit;resize:vertical;box-sizing:border-box"></textarea>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px;flex-wrap:wrap">
          <span id="bl-msg-ok" style="align-self:center;color:var(--good, #1a7f4b);font-size:13px;margin-right:auto"></span>
          <button class="theme-btn" id="bl-msg-wa">Abrir no WhatsApp</button>
          <button class="theme-btn primary" id="bl-msg-copiar">Copiar mensagem</button>
        </div></div>`;
      document.body.appendChild(m);
      const fechar = ()=> m.style.display = "none";
      m.addEventListener("click", e=>{ if(e.target===m) fechar(); });
      document.getElementById("bl-msg-x").onclick = fechar;
      document.addEventListener("keydown", e=>{ if(e.key==="Escape") fechar(); });
      document.getElementById("bl-msg-copiar").onclick = async ()=>{
        const t = document.getElementById("bl-msg-txt");
        try{ await navigator.clipboard.writeText(t.value); }catch(e){ t.select(); document.execCommand("copy"); }
        document.getElementById("bl-msg-ok").textContent = "✓ Copiada! É só colar na conversa.";
      };
      document.getElementById("bl-msg-wa").onclick = ()=>{
        const t = document.getElementById("bl-msg-txt").value;
        window.open("https://wa.me/?text=" + encodeURIComponent(t), "_blank");
      };
    }
    document.getElementById("bl-msg-tit").textContent = titulo;
    document.getElementById("bl-msg-txt").value = texto;
    document.getElementById("bl-msg-ok").textContent = "";
    m.style.display = "flex";
  }
};
function backlogD3Mais(b){
  return Object.entries(b.dias||{}).reduce((s,[k,qtd]) => (+k.replace("D_","")) >= 3 ? s + qtd : s, 0);
}
// Em vez de um selo por dia (D1, D2, D3... até D15 — poluído demais), agrupa
// em faixas de severidade: D1-D2 (ainda não crítico, cinza/discreto),
// D3-D5 (atenção), D6-D10 (sério), D11+ (crítico). Cada DOP mostra no máximo
// 4 selos em vez de até 15.
function backlogDiasChips(b){
  const dias = b.dias || {};
  const faixa = (lo,hi) => Object.entries(dias).reduce((s,[k,qtd])=>{
    const n = +k.replace("D_","");
    return (n>=lo && n<=hi) ? s+qtd : s;
  },0);
  const faixas = [
    { lo:1, hi:2, cls:"good", label:"D1-D2", mute:true },
    { lo:3, hi:5, cls:"warning", label:"D3-D5" },
    { lo:6, hi:10, cls:"serious", label:"D6-D10" },
    { lo:11, hi:999, cls:"critical", label:"D11+" }
  ];
  return faixas.map(f=>{
    const qtd = faixa(f.lo, f.hi);
    if(qtd<=0) return "";
    const estilo = f.mute ? ' style="margin:2px 4px 2px 0; opacity:.7;"' : ' style="margin:2px 4px 2px 0;"';
    return `<span class="badge ${f.cls}"${estilo}><span class="ic"></span>${f.label} · ${qtd.toLocaleString("pt-BR")}</span>`;
  }).join("");
}
// Procura esse DOP nos dados de Análise de Backlog (Forward/RR/BSC) — usado
// pelo Detalhe da Agência pra trazer "Backlog Envelhecido" e "% Atrasados"
// direto dessa planilha (mais atual pra esses DOPs) em vez da BASE_TRATADA,
// quando o DOP tiver dado lá. Se o mesmo DOP aparecer em mais de uma frente
// (raro), usa a mais grave (mais pacotes parados).
function backlogInfoForDop(dop){
  if(!BACKLOG_LOADED || !BACKLOG_DATA.length) return null;
  const alvo = String(dop).trim().toLowerCase();
  const matches = BACKLOG_DATA.filter(b => String(b.dop).trim().toLowerCase() === alvo);
  if(!matches.length) return null;
  return matches.reduce((pior, b) => (!pior || b.totalArrastado > pior.totalArrastado) ? b : pior, null);
}
// Todas as linhas desse DOP na Análise de Backlog, uma por frente onde ele
// aparece (normalmente só uma, mas o mesmo DOP pode existir em mais de uma
// planilha) — usado pro total consolidado de Backlog Envelhecido.
function backlogAllMatchesForDop(dop){
  if(!BACKLOG_LOADED || !BACKLOG_DATA.length) return [];
  const alvo = String(dop).trim().toLowerCase();
  return BACKLOG_DATA.filter(b => String(b.dop).trim().toLowerCase() === alvo);
}
// Monta { frente: totalEnvelhecido } somando todas as linhas desse DOP,
// já incluindo as três frentes padrão com 0 quando não têm dado, pra sempre
// mostrar o comparativo completo (Forward/RR/BSC Failed) no Detalhe.
function backlogEnvelhecidoPorFrente(matches){
  const porFrente = {};
  BACKLOG_FRENTE_ORDEM.forEach(f => { porFrente[f] = 0; });
  matches.forEach(b=>{
    const frente = b.frente || "Não informado";
    porFrente[frente] = (porFrente[frente] || 0) + backlogEnvelhecidoFrente(b);
  });
  return porFrente;
}
// HTML do detalhamento por frente (usado dentro do quadro "Backlog
// Envelhecido" do Detalhe da Agência) — mesma ordem/cores já usadas na
// Análise de Backlog (backlogFrenteOrdem/backlogFrenteBadgeClass).
function backlogEnvelhecidoBreakdownHtml(porFrente){
  const frentes = [...new Set([...BACKLOG_FRENTE_ORDEM, ...Object.keys(porFrente)])]
    .sort((a,b)=> backlogFrenteOrdem(a) - backlogFrenteOrdem(b));
  return frentes.map(f=>{
    const v = porFrente[f] || 0;
    return `<div class="backlog-envelhecido-row"><span class="badge ${backlogFrenteBadgeClass(f)}"><span class="ic"></span>${f}</span><span class="val">${v.toLocaleString("pt-BR")}</span></div>`;
  }).join("");
}
// "Envelhecido" = pacotes em D3 pra cima — mesmo corte de "crítico" já
// combinado pra prioridade na Análise de Backlog (D1-D2 ainda não é
// considerado envelhecido/crítico). Mesma soma de backlogD3Mais, só que
// calculada direto (essa função é usada antes de o objeto ganhar d3Mais).
function backlogEnvelhecidoFrente(b){
  return backlogD3Mais(b);
}
// % do Backlog_total do DOP (coluna da planilha da frente) que já está
// parado (D1+). Sem Backlog_total > 0 mas com pacote parado, considera 100%
// (só tem o que está atrasado).
function backlogPctAtrasadosFrente(b){
  if(b.backlogTotal > 0) return (b.totalArrastado / b.backlogTotal) * 100;
  return b.totalArrastado > 0 ? 100 : 0;
}
// Agrupado primeiro por FRENTE (Forward/RR/BSC Failed), depois por analista
// (RESPONSÁVEL) dentro de cada frente: cada linha de analista tem o total de
// DOPs/pacotes parados sob ele; clicar expande a lista dos DOPs (agência +
// dias de aging), igual mostrava antes, só que agora com mais um nível.
function renderBacklogAnalise(filtro){
  BL_MSG.itens = [];
  const el = document.getElementById("backlog-list");
  const badge = document.getElementById("nav-backlog-badge");
  if(!el) return;
  if(!BACKLOG_LOADED){
    el.innerHTML = '<div class="empty-state">Abra esta aba para carregar a análise de backlog.</div>';
    return;
  }
  const termo = (filtro||"").trim().toLowerCase();
  // Independente dos filtros do topo (Responsável, Estação, Cidade...) —
  // essa aba usa as planilhas de frente direto, sem cruzar com a base
  // principal do painel (ver comentário acima). Frente/Regional/Sub-Regional/
  // Analista têm filtro próprio (backlogFilters), só dessa seção.
  const linhas = BACKLOG_DATA.filter(b =>
    (!backlogFilters.frente || b.frente===backlogFilters.frente) &&
    (!backlogFilters.regional || b.regional===backlogFilters.regional) &&
    (!backlogFilters.subregional || b.subRegional===backlogFilters.subregional) &&
    (!backlogFilters.analista || b.resp===backlogFilters.analista) &&
    (!backlogFilters.estacao.length || backlogFilters.estacao.includes(b.estacao))
  ).map(b => ({ ...b, d3Mais: backlogD3Mais(b) }));
  if(badge) badge.textContent = linhas.length;
  if(!linhas.length){
    el.innerHTML = '<div class="empty-state">Nenhum DOP com pacotes parados (D1+) para os filtros atuais.</div>';
    return;
  }
  // Monta um grupo de analista (usado dentro de cada frente).
  function montaGrupoAnalista(frente, resp, rows){
    // DOPs mais graves (mais pacotes em D3+) primeiro — é o que importa
    // olhar primeiro dentro do analista.
    const rowsOrdenadas = [...rows].sort((a,b)=> (b.d3Mais - a.d3Mais) || (b.totalArrastado - a.totalArrastado));
    return {
      frente, resp, rows: rowsOrdenadas, totalDops: rows.length,
      totalArrastado: rows.reduce((s,b)=>s+b.totalArrastado,0),
      totalD3Mais: rows.reduce((s,b)=>s+b.d3Mais,0)
    };
  }
  // Agrupa por frente, e dentro de cada frente por analista.
  const porFrente = new Map();
  linhas.forEach(b=>{
    const frente = b.frente || "Não informado";
    const resp = b.resp || "Não informado";
    if(!porFrente.has(frente)) porFrente.set(frente, new Map());
    const porAnalista = porFrente.get(frente);
    if(!porAnalista.has(resp)) porAnalista.set(resp, []);
    porAnalista.get(resp).push(b);
  });
  function montaFrentes(porFrenteMap, termo){
    let frentes = [...porFrenteMap.entries()].map(([frente, porAnalista])=>{
      let grupos = [...porAnalista.entries()].map(([resp, rows])=> montaGrupoAnalista(frente, resp, rows));
      if(termo){
        grupos = grupos
          .map(g=>{
            const matchResp = g.resp.toLowerCase().includes(termo);
            const rows = matchResp ? g.rows : g.rows.filter(b =>
              String(b.dop).toLowerCase().includes(termo) || (b.agencia||"").toLowerCase().includes(termo));
            return rows.length ? montaGrupoAnalista(frente, g.resp, rows) : null;
          })
          .filter(Boolean);
      }
      // Prioriza quem tem mais pacotes em D3+ (o que é crítico agora); total
      // geral só desempata.
      grupos.sort((a,b)=> (b.totalD3Mais - a.totalD3Mais) || (b.totalArrastado - a.totalArrastado));
      return {
        frente, grupos,
        totalDops: grupos.reduce((s,g)=>s+g.totalDops,0),
        totalArrastado: grupos.reduce((s,g)=>s+g.totalArrastado,0),
        totalD3Mais: grupos.reduce((s,g)=>s+g.totalD3Mais,0)
      };
    }).filter(f=> f.grupos.length);
    // Ordem fixa de frentes (Forward, RR, BSC Failed, depois qualquer outra
    // em ordem alfabética) — não muda com o resultado da busca/filtro.
    frentes.sort((a,b)=> backlogFrenteOrdem(a.frente) - backlogFrenteOrdem(b.frente));
    return frentes;
  }
  const listaFrentes = montaFrentes(porFrente, termo);
  if(!listaFrentes.length){
    el.innerHTML = '<div class="empty-state">Nenhum resultado para essa busca.</div>';
    return;
  }
  // Com busca ativa, os grupos com resultado abrem sozinhos e mostram a
  // lista de DOPs inteira (pra não esconder o que foi encontrado); sem
  // busca, respeita o que a usuária já tinha aberto/fechado manualmente.
  el.innerHTML = listaFrentes.map(f=>{
    // Com busca ativa mostra todos os analistas da frente que bateram (senão
    // esconderia resultado); sem busca, respeita o que a usuária já expandiu
    // "Ver todos os analistas" nesse quadrinho — senão só os primeiros
    // BACKLOG_ANALISTA_PREVIEW, pra não virar uma lista gigante na tela.
    const analistasAbertos = termo ? true : BACKLOG_FRENTES_EXPANDED.has(f.frente);
    const gruposVisiveis = analistasAbertos ? f.grupos : f.grupos.slice(0, BACKLOG_ANALISTA_PREVIEW);
    const temMaisAnalistas = f.grupos.length > BACKLOG_ANALISTA_PREVIEW;
    const gruposHtml = gruposVisiveis.map(g=>{
      const key = backlogGrupoKey(g.frente, g.resp);
      const aberto = termo ? true : BACKLOG_EXPANDED.has(key);
      const dopsAbertos = termo ? true : BACKLOG_DOPS_EXPANDED.has(key);
      const dopsVisiveis = dopsAbertos ? g.rows : g.rows.slice(0, BACKLOG_DOP_PREVIEW);
      const temMais = g.rows.length > BACKLOG_DOP_PREVIEW;
      const dopsRowsHtml = !aberto ? "" : dopsVisiveis.map(b => {
        const local = [b.cidade, b.estacao].filter(Boolean).join(" · ");
        return `
        <div class="alert-row backlog-dop-row" data-dop="${b.dop}" style="grid-template-columns:1.4fr 0.9fr; cursor:pointer; align-items:flex-start;" title="Clique para ver o detalhe de ${b.agencia}">
          <div><div class="alert-name">${b.agencia}</div><div class="alert-sub">DOP ${b.dop}${local ? " · " + local : ""} · ${b.totalArrastado.toLocaleString("pt-BR")} pacote${b.totalArrastado>1?'s':''} parado${b.totalArrastado>1?'s':''}</div></div>
          <div style="display:flex; flex-wrap:wrap; justify-content:flex-end; align-items:center;">${backlogDiasChips(b)}${backlogD3Mais(b) > 0 ? `<button class="theme-btn bl-msg-btn" data-msg="${BL_MSG.guardar(b)}" title="Montar mensagem para a agência sobre os pacotes pendentes" style="margin:2px 0 2px 4px; padding:3px 9px; font-size:12px;">💬 Mensagem</button>` : ""}</div>
        </div>`;
      }).join("");
      const toggleDopsHtml = (!aberto || !temMais) ? "" : `
        <div class="backlog-dops-toggle" data-key="${key}" style="cursor:pointer; color:var(--brand); font-weight:600; font-size:12px; padding:8px 4px 2px;">
          ${dopsAbertos ? "− Mostrar menos" : `+ Ver todos os ${g.rows.length} DOPs`}
        </div>`;
      return `
        <div class="backlog-analista-group">
          <div class="alert-row backlog-analista-row" data-key="${key}" style="grid-template-columns:16px 1fr auto; cursor:pointer;">
            <span class="backlog-caret ${aberto?'open':''}">▸</span>
            <div><div class="alert-name">${g.resp}</div><div class="alert-sub">${g.totalDops} DOP${g.totalDops>1?'s':''} · ${g.totalArrastado.toLocaleString("pt-BR")} parado${g.totalArrastado>1?'s':''} no total</div></div>
            <span class="badge ${g.totalD3Mais>0 ? 'critical' : 'good'}"><span class="ic"></span>${g.totalD3Mais>0 ? g.totalD3Mais.toLocaleString("pt-BR") + " em D3+" : "sem D3+"}</span>
          </div>
          <div class="backlog-analista-dops"${aberto?"":' style="display:none"'}>${dopsRowsHtml}${toggleDopsHtml}</div>
        </div>`;
    }).join("");
    const toggleAnalistasHtml = (!temMaisAnalistas) ? "" : `
      <div class="backlog-analistas-toggle" data-frente="${f.frente}">
        ${analistasAbertos ? "− Mostrar menos analistas" : `+ Ver todos os ${f.grupos.length} analistas`}
      </div>`;
    return `
      <div class="backlog-frente-group">
        <div class="backlog-frente-head">
          <span class="badge ${backlogFrenteBadgeClass(f.frente)}"><span class="ic"></span>${f.frente}</span>
          <span class="backlog-frente-summary">${f.totalDops} DOP${f.totalDops>1?'s':''} · ${f.totalArrastado.toLocaleString("pt-BR")} parado${f.totalArrastado>1?'s':''} · ${f.totalD3Mais>0 ? f.totalD3Mais.toLocaleString("pt-BR") + " em D3+" : "sem D3+"}</span>
        </div>
        ${gruposHtml}
        ${toggleAnalistasHtml}
      </div>`;
  }).join("");
  el.querySelectorAll(".backlog-analista-row[data-key]").forEach(row=>{
    row.addEventListener("click", ()=>{
      const key = row.dataset.key;
      if(BACKLOG_EXPANDED.has(key)) BACKLOG_EXPANDED.delete(key); else BACKLOG_EXPANDED.add(key);
      renderBacklogAnalise(backlogSearchInput ? backlogSearchInput.value : "");
    });
  });
  el.querySelectorAll(".backlog-dops-toggle[data-key]").forEach(row=>{
    row.addEventListener("click", ev=>{
      ev.stopPropagation();
      const key = row.dataset.key;
      if(BACKLOG_DOPS_EXPANDED.has(key)) BACKLOG_DOPS_EXPANDED.delete(key); else BACKLOG_DOPS_EXPANDED.add(key);
      renderBacklogAnalise(backlogSearchInput ? backlogSearchInput.value : "");
    });
  });
  el.querySelectorAll(".backlog-dop-row[data-dop]").forEach(row=>{
    row.addEventListener("click", ev=>{ ev.stopPropagation(); openDetail(row.dataset.dop); });
  });
  el.querySelectorAll(".bl-msg-btn[data-msg]").forEach(btn=>{
    btn.addEventListener("click", ev=>{ ev.stopPropagation(); BL_MSG.abrir(btn.dataset.msg); });
  });
  el.querySelectorAll(".backlog-analistas-toggle[data-frente]").forEach(row=>{
    row.addEventListener("click", ()=>{
      const frente = row.dataset.frente;
      if(BACKLOG_FRENTES_EXPANDED.has(frente)) BACKLOG_FRENTES_EXPANDED.delete(frente); else BACKLOG_FRENTES_EXPANDED.add(frente);
      renderBacklogAnalise(backlogSearchInput ? backlogSearchInput.value : "");
    });
  });
}
const backlogSearchInput = document.getElementById("backlog-search");
if(backlogSearchInput){
  backlogSearchInput.addEventListener("input", e=> renderBacklogAnalise(e.target.value));
}
const backlogRefreshBtn = document.getElementById("backlog-refresh");
if(backlogRefreshBtn) backlogRefreshBtn.addEventListener("click", ()=> loadBacklogAnalise());
// ==================== NOTAS FISCAIS PENDENTES ====================
// Mesmo padrão sob demanda do Histórico/Backlog: só busca (?tipo=pagamentos)
// quando a aba é aberta pela 1ª vez. Filtros (mês/regional/sub-regional/
// analista) e agregação por grupo são feitos aqui no navegador, direto em
// cima da lista de DOPs pendentes que vem do Apps Script (que já varre
// Julho, Agosto etc. e já deriva a regional — ver pagColetarPendentes em
// Pagamentos.gs).
let NF_DATA = [];
// Total de DOPs (e de pendentes) por mês / sub-regional / analista — vem do
// Apps Script no campo "totais" (aba PAGAMENTOS_TOTAIS). É o que permite
// mostrar, por analista, "total de DOPs", "pendentes" e "% pendente". Se o
// Apps Script ainda for a versão antiga (sem "totais"), fica vazio e o
// quadro "Por Analista" mostra só a contagem de pendentes, como antes.
let NF_TOTAIS = [];
let NF_LOADED = false;
// Controle de "frescor" dos dados da aba Pagamentos:
//  NF_BASE_EM  -> quando o Apps Script leu a planilha PAYMENTS pela última
//                 vez (campo "updatedAt" da resposta = hora do PAG_CACHE);
//  NF_ERRO     -> motivo da última tentativa de atualizar, se falhou. Os
//                 números da carga anterior continuam na tela, mas com aviso;
//  NF_LOADING  -> evita duas buscas ao mesmo tempo (botão + automático).
let NF_BASE_EM = null;
let NF_ERRO = null;
let NF_LOADING = false;
// O gatilho pagAtualizarPainel roda a cada 15 min; passou disso com folga,
// a base está parada (gatilho inexistente ou falhando).
const NF_BASE_VELHA_MS = 40 * 60 * 1000;
let nfFilters = { mes:"", regional:"", subregional:"", analista:"", statussvp:"", statuspag:"" };
// Emissões de NF já agregadas pelo Apps Script (campo "emissoes" da resposta
// de ?tipo=pagamentos): uma linha por mês / regional / sub-regional /
// analista / status SVP / status de pagamento, com "qtd" (nº de NFs) e
// "valor" (R$ a pagar). Alimenta o "Resumo Financeiro" e o "Monitoramento
// de Emissões". Se o Apps Script ainda não devolver "emissoes", os dois
// quadros mostram um aviso e o resto da aba continua funcionando igual.
let NF_EMISSOES = [];
let NF_EMISSOES_OK = false;
const NF_MESES_PT = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
// "2026-08-01T03:00:00.000Z" -> "Agosto/2026". Usa UTC (não o fuso do
// navegador) pra não "voltar" um mês perto da virada, mesma lógica do
// fmtDateShort do Histórico. Se não for uma data reconhecível, devolve o
// valor original sem mexer.
function nfFormatMes(v){
  if(v===null || v===undefined || v==="") return "—";
  const d = new Date(v);
  if(!isNaN(d) && /^\d{4}-\d{2}-\d{2}/.test(String(v))){
    return NF_MESES_PT[d.getUTCMonth()] + "/" + d.getUTCFullYear();
  }
  return String(v);
}
function nfHoraTxt(d){
  const hoje = new Date();
  const mesmoDia = d.getDate()===hoje.getDate() && d.getMonth()===hoje.getMonth() && d.getFullYear()===hoje.getFullYear();
  const hora = d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
  return mesmoDia ? hora : (d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"}) + " às " + hora);
}
// Linha logo abaixo do título da aba: diz de quando são os números e avisa
// quando eles estão velhos (atualização falhou ou base parada).
function renderNfStatus(){
  const el = document.getElementById("nf-status");
  if(!el) return;
  const aviso = t => `<span style="color:var(--critical);font-weight:600;">⚠ ${t}</span>`;
  const partes = [];
  const d = NF_BASE_EM ? new Date(NF_BASE_EM) : null;
  const baseOk = d && !isNaN(d);
  if(NF_LOADING && !NF_LOADED){ el.innerHTML = ""; return; }
  if(baseOk) partes.push("Planilha PAYMENTS lida às <b>" + nfHoraTxt(d) + "</b>");
  if(NF_LOADING) partes.push("atualizando…");
  if(NF_ERRO && NF_LOADED){
    partes.push(aviso("Não consegui atualizar agora (" + esc(NF_ERRO) + "). Os números abaixo são da leitura anterior e podem estar desatualizados."));
  } else if(baseOk && (Date.now() - d.getTime()) > NF_BASE_VELHA_MS){
    partes.push(aviso("A base não é atualizada há mais de 40 minutos. O gatilho pagAtualizarPainel (Apps Script) pode estar parado — os números podem não bater com a planilha."));
  }
  el.innerHTML = partes.join(" · ");
}
// "silencioso" = atualização automática: não troca nada na tela por
// animação de carregamento, só a linha de status.
async function loadNotasFiscais(silencioso){
  if(NF_LOADING) return;
  NF_LOADING = true;
  const el = document.getElementById("nf-rank-regional");
  // Só mostra a animação na 1ª carga; nas seguintes os números atuais
  // ficam na tela até os novos chegarem.
  if(el && !NF_LOADED) el.innerHTML = loaderHtml('Carregando pendências…');
  renderNfStatus();
  try{
    const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
    // Timeout maior que o padrão: se a aba PAGAMENTOS ainda não tiver sido
    // populada nenhuma vez (gatilho ainda não rodou), o Apps Script cai
    // pro cálculo ao vivo (lento, lê Julho/Agosto inteiros) só nessa
    // primeira vez — depois disso o cache já existe e a resposta é rápida.
    const json = await fetchViaIframe(API_URL + sep + "tipo=pagamentos", 60000);
    const brutos = Array.isArray(json) ? json : (json.pendentes || []);
    // A coluna "mes" na planilha vem como data de verdade, não texto — o
    // Apps Script devolve isso em JSON como "2026-08-01T03:00:00.000Z".
    // Convertemos aqui pra "Agosto/2026" antes de tudo, pra filtro e tabela
    // já usarem o texto legível (em vez do timestamp cru que aparecia no
    // seletor "Mês").
    NF_DATA = brutos.map(d => Object.assign({}, d, { mes: nfFormatMes(d.mes) }));
    const totaisBrutos = (!Array.isArray(json) && Array.isArray(json.totais)) ? json.totais : [];
    NF_TOTAIS = totaisBrutos.map(t => Object.assign({}, t, {
      mes: nfFormatMes(t.mes),
      total: Number(t.total) || 0,
      pendentes: Number(t.pendentes) || 0
    }));
    NF_EMISSOES_OK = !Array.isArray(json) && Array.isArray(json.emissoes);
    NF_EMISSOES = (NF_EMISSOES_OK ? json.emissoes : []).map(e => ({
      mes: nfFormatMes(e.mes),
      regional: nfTxt(e.regional),
      subRegional: nfTxt(e.subRegional),
      analista: nfTxt(e.analista),
      statusSvp: nfTxt(e.statusSvp) || "(vazio)",
      statusPag: nfTxt(e.statusPagamento),
      qtd: Number(e.qtd) || 0,
      valor: Number(e.valor) || 0
    }));
    NF_BASE_EM = (!Array.isArray(json) && json.updatedAt) || null;
    NF_ERRO = null;
    NF_LOADED = true;
    NF_LOADING = false;
    populateNfFilters();
    renderNotasFiscais();
  } catch(err){
    console.error(err);
    NF_LOADING = false;
    NF_ERRO = err.message || "erro desconhecido";
    if(NF_LOADED){
      // Já havia números na tela: eles ficam, mas a linha de status avisa
      // que são da leitura anterior (antes o erro aparecia só num quadro e
      // o resto parecia atualizado).
      renderNotasFiscais();
    } else if(el){
      el.innerHTML = '<div class="empty-state">Não foi possível carregar as pendências agora (' + esc(NF_ERRO) + ').</div>';
    }
  }
  renderNfStatus();
}
function nfUniq(rows, field){ return [...new Set(rows.map(d=>d[field]).filter(Boolean))].sort(); }
// Filtra NF_DATA pelos filtros já escolhidos, exceto o campo "exceptKey" —
// usado pra popular cada select só com as opções que ainda fazem sentido
// dado o que já foi selecionado nos outros (ex: escolher a Sub-Regional
// "CO" deixa o select de Analista mostrando só quem tem DOP pendente na CO).
function nfFilteredExcept(exceptKey){
  return NF_DATA.filter(d =>
    (exceptKey==="mes" || !nfFilters.mes || d.mes===nfFilters.mes) &&
    (exceptKey==="regional" || !nfFilters.regional || d.regional===nfFilters.regional) &&
    (exceptKey==="subregional" || !nfFilters.subregional || d.subRegional===nfFilters.subregional) &&
    (exceptKey==="analista" || !nfFilters.analista || d.analista===nfFilters.analista)
  );
}
function nfTxt(v){ return String(v==null ? "" : v).trim(); }
// Mesma ideia do nfFilteredExcept, para as linhas de emissões (que têm dois
// filtros a mais: Status SVP e Status Pagamento).
function nfEmFilteredExcept(exceptKey){
  return NF_EMISSOES.filter(e =>
    (exceptKey==="mes" || !nfFilters.mes || e.mes===nfFilters.mes) &&
    (exceptKey==="regional" || !nfFilters.regional || e.regional===nfFilters.regional) &&
    (exceptKey==="subregional" || !nfFilters.subregional || e.subRegional===nfFilters.subregional) &&
    (exceptKey==="analista" || !nfFilters.analista || e.analista===nfFilters.analista) &&
    (exceptKey==="statussvp" || !nfFilters.statussvp || e.statusSvp===nfFilters.statussvp) &&
    (exceptKey==="statuspag" || !nfFilters.statuspag || e.statusPag===nfFilters.statuspag)
  );
}
// Opções dos filtros de cima = o que existe nos pendentes + o que existe nas
// emissões (um mês sem nenhum pendente continua aparecendo no seletor).
function nfOpcoes(exceptKey, campo){
  return [...new Set(nfUniq(nfFilteredExcept(exceptKey), campo).concat(nfUniq(nfEmFilteredExcept(exceptKey), campo)))].sort();
}
// "Outubro/2026" -> 202610, pra ordenar os meses pelo calendário (mais recente primeiro)
function nfMesChave(m){
  const p = String(m||"").split("/"); const i = NF_MESES_PT.indexOf(p[0]);
  return i < 0 ? 0 : (+p[1]||0) * 100 + i + 1;
}
function populateNfFilters(){
  populateSelect("nf-f-mes", nfOpcoes("mes","mes").sort((a,b)=> nfMesChave(b) - nfMesChave(a)));
  populateSelect("nf-f-regional", nfOpcoes("regional","regional"));
  populateSelect("nf-f-subregional", nfOpcoes("subregional","subRegional"));
  populateSelect("nf-f-analista", nfOpcoes("analista","analista"));
  populateSelect("nf-f-statussvp", nfUniq(nfEmFilteredExcept("statussvp"),"statusSvp"));
  populateSelect("nf-f-statuspag", nfUniq(nfEmFilteredExcept("statuspag"),"statusPag"));
}
["mes","regional","subregional","analista","statussvp","statuspag"].forEach(k=>{
  const elSel = document.getElementById("nf-f-"+k);
  if(elSel) elSel.addEventListener("change", e=>{ nfFilters[k]=e.target.value; populateNfFilters(); renderNotasFiscais(); });
});
function nfFiltered(){
  return NF_DATA.filter(d =>
    (!nfFilters.mes || d.mes===nfFilters.mes) &&
    (!nfFilters.regional || d.regional===nfFilters.regional) &&
    (!nfFilters.subregional || d.subRegional===nfFilters.subregional) &&
    (!nfFilters.analista || d.analista===nfFilters.analista)
  );
}
// Mesmos filtros de nfFiltered(), aplicados aos totais por analista.
function nfTotaisFiltered(){
  return NF_TOTAIS.filter(t =>
    (!nfFilters.mes || t.mes===nfFilters.mes) &&
    (!nfFilters.regional || t.regional===nfFilters.regional) &&
    (!nfFilters.subregional || t.subRegional===nfFilters.subregional) &&
    (!nfFilters.analista || t.analista===nfFilters.analista)
  );
}
function nfPct(pend, total){
  if(!total) return "—";
  const p = pend/total*100;
  return (p>0 && p<1 ? p.toFixed(1) : Math.round(p)) + "%";
}
// Quadro "Por Analista": para cada analista, total de DOPs no nome dele,
// quantos ainda estão em "Analista validar" (nota pendente) e o % pendente.
// Ordenado por quem tem mais pendentes.
function nfRenderAnalistaList(targetId, totais){
  const el = document.getElementById(targetId);
  if(!el) return;
  const m = {};
  totais.forEach(t=>{
    const k = t.analista || "(vazio)";
    const o = m[k] || (m[k] = { label:k, total:0, pend:0 });
    o.total += t.total; o.pend += t.pendentes;
  });
  const grupos = Object.values(m).filter(g=>g.total>0)
    .sort((a,b)=> b.pend-a.pend || b.total-a.total || a.label.localeCompare(b.label));
  if(!grupos.length){ el.innerHTML = emptyRow(); return; }
  // Estilos embutidos (em vez das classes hist-rank-*) pra não depender do
  // layout de celular dessas classes, que só prevê uma coluna de valor.
  const cols = "display:grid;grid-template-columns:18px minmax(0,1fr) 44px 66px 50px;align-items:center;gap:10px;";
  const numCss = "text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;";
  const head = `<div class="col-head" style="${cols}padding:2px 10px 8px 6px;">
      <span></span><span>Analista</span><span style="${numCss}">Total</span><span style="${numCss}">Pendentes</span><span style="${numCss}">% pend.</span>
    </div>`;
  const linhas = grupos.map((g,i)=>{
    const frac = g.total ? Math.min(g.pend/g.total,1)*100 : 0;
    return `
    <div style="${cols}padding:7px 6px;font-size:12.5px;" title="${g.label}: ${g.pend} pendente(s) de ${g.total} DOP(s)">
      <div class="rank-num">${i+1}</div>
      <div style="min-width:0;">
        <div class="hist-rank-label">${g.label}</div>
        <div class="hbar-track" style="height:5px;margin-top:4px;"><div class="hbar-fill" style="width:${frac.toFixed(1)}%;background:var(--brand)"></div></div>
      </div>
      <div style="${numCss}color:var(--text-secondary);">${g.total}</div>
      <div style="${numCss}color:var(--text-primary);font-weight:700;">${g.pend}</div>
      <div style="${numCss}color:var(--brand);font-weight:700;">${nfPct(g.pend, g.total)}</div>
    </div>`;
  }).join("");
  el.innerHTML = head + `<div class="hist-rank-rows hist-rank-rows-scroll">${linhas}</div>`;
}
function nfGroupCount(rows, field){
  const m = {};
  rows.forEach(d=>{ const k = d[field] || "(vazio)"; m[k] = (m[k]||0)+1; });
  return Object.entries(m).map(([label,value])=>({label,value})).sort((a,b)=>b.value-a.value);
}
function nfRenderRankList(targetId, groups){
  const el = document.getElementById(targetId);
  if(!el) return;
  if(!groups.length){ el.innerHTML = emptyRow(); return; }
  const max = Math.max(...groups.map(g=>g.value),1);
  el.innerHTML = groups.map((g,i)=>`
    <div class="hist-rank-row" style="grid-template-columns:18px 1fr 60px 42px;">
      <div class="rank-num">${i+1}</div>
      <div class="hist-rank-label">${g.label}</div>
      <div class="hbar-track"><div class="hbar-fill" style="width:${(g.value/max*100).toFixed(1)}%;background:var(--brand)"></div></div>
      <div class="hist-rank-val">${g.value}</div>
    </div>`).join("");
}
// ---------- Emissões: Resumo Financeiro + Monitoramento ----------
// Cor segue o STATUS (não a posição): o mesmo status tem sempre a mesma cor,
// com qualquer filtro. Status fora desta lista entram na sequência extra e,
// depois dela, em cinza.
const NF_EM_ORDEM = ["aguardando validacao","upload via svp","upload via forms","w/ cnae","w/o cnae"];
const NF_EM_CORES = ["var(--series-2)","var(--series-3)","var(--series-1)","var(--series-4)","var(--series-7)"];
const NF_EM_CORES_EXTRA = ["var(--series-5)"];
function nfEmKey(s){ return String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().trim(); }
// Lista fixa dos status existentes na base inteira (não só no filtro), na
// ordem de empilhamento, cada um com a sua cor.
function nfEmStatusLista(){
  const nomes = [...new Set(NF_EMISSOES.map(e=>e.statusSvp))];
  const pos = n => { const i = NF_EM_ORDEM.indexOf(nfEmKey(n)); return i<0 ? 99 : i; };
  nomes.sort((a,b)=> pos(a)-pos(b) || a.localeCompare(b));
  let extra = 0;
  return nomes.map(n=>{
    const i = NF_EM_ORDEM.indexOf(nfEmKey(n));
    const cor = i>=0 ? NF_EM_CORES[i] : (NF_EM_CORES_EXTRA[extra++] || "var(--text-muted)");
    return { nome:n, cor };
  });
}
function nfBRL(v){ return (v||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"}); }
function nfInt(v){ return Math.round(v||0).toLocaleString("pt-BR"); }
function nfPct2(parte, total){ return total ? (parte/total*100).toFixed(2).replace(".",",")+"%" : "—"; }
function nfEmAviso(){
  return '<div class="empty-state">Os dados de emissões ainda não chegam do Apps Script. Falta atualizar o Pagamentos.gs para enviar o campo "emissoes".</div>';
}
function renderNfEmResumo(){
  const el = document.getElementById("nf-em-resumo");
  if(!el) return;
  if(!NF_EMISSOES_OK){ el.innerHTML = nfEmAviso(); return; }
  const rows = nfEmFilteredExcept("");
  const m = {};
  rows.forEach(e=>{ const o = m[e.statusSvp] || (m[e.statusSvp] = {nome:e.statusSvp, qtd:0, valor:0}); o.qtd += e.qtd; o.valor += e.valor; });
  const grupos = Object.values(m).sort((a,b)=> b.qtd-a.qtd || b.valor-a.valor);
  if(!grupos.length){ el.innerHTML = '<div class="empty-state">Nenhuma emissão para os filtros atuais.</div>'; return; }
  const totQtd = grupos.reduce((s,g)=>s+g.qtd,0), totValor = grupos.reduce((s,g)=>s+g.valor,0);
  const cores = {}; nfEmStatusLista().forEach(s=>{ cores[s.nome] = s.cor; });
  const th = "cursor:default;";
  const linhas = grupos.map(g=>`<tr style="cursor:default;">
      <td><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${cores[g.nome]||"var(--text-muted)"};margin-right:8px;vertical-align:-1px;"></span>${esc(g.nome)}</td>
      <td class="num">${nfInt(g.qtd)}</td>
      <td class="num">${nfBRL(g.valor)}</td>
      <td class="num" style="font-weight:700;">${nfPct2(g.valor, totValor)}</td>
    </tr>`).join("");
  el.innerHTML = `<table class="data">
    <thead><tr><th style="${th}">Status SVP</th><th class="num" style="${th}">Qtd. NFe</th><th class="num" style="${th}">Valor a Pagar</th><th class="num" style="${th}">% do Valor</th></tr></thead>
    <tbody>${linhas}</tbody>
    <tfoot><tr style="font-weight:700;">
      <td style="border-bottom:none;border-top:1px solid var(--border);">Total geral</td>
      <td class="num" style="border-bottom:none;border-top:1px solid var(--border);">${nfInt(totQtd)}</td>
      <td class="num" style="border-bottom:none;border-top:1px solid var(--border);">${nfBRL(totValor)}</td>
      <td class="num" style="border-bottom:none;border-top:1px solid var(--border);">${totValor ? "100,00%" : "—"}</td>
    </tr></tfoot></table>`;
}
// Uma barra empilhada por Sub-Regional (segmento = Status SVP). Ordenado por
// quem tem mais NF "Aguardando validação"; as duas colunas da direita dão
// esse número e o total. Clicar numa linha filtra a aba por essa
// Sub-Regional (clicar de novo tira o filtro).
function renderNfEmChart(){
  const el = document.getElementById("nf-em-chart");
  const leg = document.getElementById("nf-em-legenda");
  if(!el) return;
  if(!NF_EMISSOES_OK){ el.innerHTML = nfEmAviso(); if(leg) leg.innerHTML = ""; return; }
  const status = nfEmStatusLista();
  // de propósito sem o filtro de Sub-Regional: a escolhida fica destacada e
  // as outras continuam visíveis pra comparar
  const rows = nfEmFilteredExcept("subregional");
  const m = {};
  rows.forEach(e=>{
    const k = e.subRegional || "(vazio)";
    const o = m[k] || (m[k] = {label:k, total:0, por:{}});
    o.total += e.qtd; o.por[e.statusSvp] = (o.por[e.statusSvp]||0) + e.qtd;
  });
  const chaveAguard = (status.find(s=>nfEmKey(s.nome)==="aguardando validacao") || {}).nome;
  const grupos = Object.values(m).filter(g=>g.total>0)
    .sort((a,b)=> (chaveAguard ? ((b.por[chaveAguard]||0)-(a.por[chaveAguard]||0)) : 0) || b.total-a.total || a.label.localeCompare(b.label));
  const usados = status.filter(s=> grupos.some(g=>g.por[s.nome]>0));
  if(leg){
    leg.innerHTML = usados.map(s=>{
      const q = grupos.reduce((t,g)=>t+(g.por[s.nome]||0),0);
      return `<span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--text-secondary);">
        <span style="width:10px;height:10px;border-radius:2px;background:${s.cor};"></span>${esc(s.nome)} <b style="color:var(--text-primary);font-variant-numeric:tabular-nums;">${nfInt(q)}</b></span>`;
    }).join("");
  }
  if(!grupos.length){ el.innerHTML = '<div class="empty-state">Nenhuma emissão para os filtros atuais.</div>'; return; }
  const max = Math.max(...grupos.map(g=>g.total), 1);
  const sel = nfFilters.subregional;
  const cols = "display:grid;grid-template-columns:minmax(64px,110px) minmax(0,1fr)" + (chaveAguard ? " 58px" : "") + " 52px;align-items:center;gap:10px;";
  const numCss = "text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;";
  const head = `<div class="col-head" style="${cols}padding:2px 8px 8px 6px;">
      <span>Sub-Regional</span><span></span>${chaveAguard ? `<span style="${numCss}">Aguard.</span>` : ""}<span style="${numCss}">Total</span>
    </div>`;
  const linhas = grupos.map((g,i)=>{
    const segs = usados.filter(s=>g.por[s.nome]>0);
    const barras = segs.map((s,j)=>`<div style="flex:${g.por[s.nome]} 1 0;min-width:2px;background:${s.cor};${j===segs.length-1 ? "border-radius:0 4px 4px 0;" : ""}"></div>`).join("");
    const ehSel = g.label===sel;
    return `<div class="nf-em-row" data-i="${i}" style="${cols}padding:5px 8px 5px 6px;border-radius:6px;cursor:pointer;font-size:12.5px;${ehSel ? "background:var(--brand-bg);" : ""}${sel && !ehSel ? "opacity:.45;" : ""}">
      <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:${ehSel ? "var(--text-primary)" : "var(--text-secondary)"};${ehSel ? "font-weight:700;" : ""}" title="${esc(g.label)}">${esc(g.label)}</div>
      <div style="height:14px;"><div style="display:flex;gap:2px;height:100%;width:${(g.total/max*100).toFixed(2)}%;min-width:3px;">${barras}</div></div>
      ${chaveAguard ? `<div style="${numCss}font-weight:700;color:var(--text-primary);">${nfInt(g.por[chaveAguard]||0)}</div>` : ""}
      <div style="${numCss}color:var(--text-secondary);">${nfInt(g.total)}</div>
    </div>`;
  }).join("");
  el.innerHTML = head + `<div class="hist-rank-rows-scroll">${linhas}</div>`;
  el.querySelectorAll(".nf-em-row").forEach(row=>{
    const g = grupos[+row.dataset.i];
    const tip = `<div class="t">${esc(g.label)}</div>` + usados.filter(s=>g.por[s.nome]>0).map(s=>
      `<div class="r"><span><span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:${s.cor};margin-right:6px;"></span>${esc(s.nome)}</span><b>${nfInt(g.por[s.nome])} · ${nfPct2(g.por[s.nome], g.total)}</b></div>`).join("") +
      `<div class="r" style="margin-top:4px;border-top:1px solid var(--border);padding-top:4px">Total de NFs <b>${nfInt(g.total)}</b></div>`;
    row.addEventListener("mousemove", ev=> sdTip(tip, ev));
    row.addEventListener("mouseleave", ()=> sdTip(null));
    row.addEventListener("click", ()=>{
      sdTip(null);
      nfFilters.subregional = (nfFilters.subregional===g.label) ? "" : g.label;
      populateNfFilters();
      const s = document.getElementById("nf-f-subregional"); if(s) s.value = nfFilters.subregional;
      renderNotasFiscais();
    });
  });
}
function renderNotasFiscais(){
  renderNfEmResumo();
  renderNfEmChart();
  const rows = nfFiltered();
  const totais = nfTotaisFiltered();
  const totalDops = totais.reduce((s,t)=>s+t.total, 0);
  const badge = document.getElementById("nav-nf-badge");
  if(badge) badge.textContent = rows.length;
  renderKpis("nf-kpi-grid", [
    {label:"Total Pendentes", value: rows.length, icon:"📄", cls: rows.length>0?"warn":"",
      sub: totalDops ? ("de " + totalDops + " DOPs · " + nfPct(rows.length, totalDops) + " pendente") : ""},
    {label:"Analistas com Pendência", value: nfUniq(rows,"analista").length, icon:"🧑‍💼"}
  ]);
  nfRenderRankList("nf-rank-regional", nfGroupCount(rows,"regional"));
  nfRenderRankList("nf-rank-subregional", nfGroupCount(rows,"subRegional"));
  if(NF_TOTAIS.length) nfRenderAnalistaList("nf-rank-analista", totais);
  else nfRenderRankList("nf-rank-analista", nfGroupCount(rows,"analista"));
  const el = document.getElementById("nf-table");
  if(el){
    if(!rows.length){
      el.innerHTML = '<tbody><tr><td class="empty-state">Nenhum DOP pendente para os filtros atuais.</td></tr></tbody>';
    } else {
      const thead = "<thead><tr><th>Mês</th><th>DOP</th><th>Empresa</th><th>Sub-Regional</th><th>Regional</th><th>Analista</th><th></th></tr></thead>";
      const tbody = "<tbody>" + rows.map(d=>`<tr><td>${d.mes||"—"}</td><td class="dop-strong">${d.dop}</td><td>${d.empresa||"—"}</td><td>${d.subRegional||"—"}</td><td>${d.regional||"—"}</td><td>${d.analista||"—"}</td><td style="text-align:right"><button class="theme-btn nf-msg-btn" data-dop="${esc(d.dop)}" title="Montar mensagem para a agência sobre a nota fiscal" style="padding:3px 9px;font-size:12px;white-space:nowrap">💬 Mensagem</button></td></tr>`).join("") + "</tbody>";
      el.innerHTML = thead + tbody;
      el.querySelectorAll(".nf-msg-btn").forEach(btn=> btn.onclick = ()=>{
        // mesmo DOP pendente em mais de um mês: cita todos os meses numa mensagem só
        const doDop = rows.filter(r=> String(r.dop)===btn.dataset.dop);
        nfAbrirMensagem(doDop);
      });
    }
  }
}
function nfAbrirMensagem(linhas){
  if(!linhas.length) return;
  const d = linhas[0];
  const h = new Date().getHours();
  const saud = h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
  const meses = [...new Set(linhas.map(r=>r.mes).filter(Boolean))].sort((a,b)=> nfMesChave(a) - nfMesChave(b));
  const lista = meses.length <= 1 ? (meses[0] || "") : meses.slice(0,-1).join(", ") + " e " + meses[meses.length-1];
  const nome = d.empresa || ("DOP " + d.dop);
  const texto = `${saud}, ${nome}! Tudo bem?\n\n`
    + `Verificamos que ainda não recebemos a nota fiscal referente ao pagamento de ${lista || "mês pendente"}`
    + ` (DOP ${d.dop}).\n\n`
    + `Poderia, por favor, nos enviar a nota ou informar o que ocorreu?\n\nObrigada!`;
  BL_MSG.abrirTexto("💬 Mensagem para " + nome, texto);
}
const nfRefreshBtn = document.getElementById("nf-refresh");
if(nfRefreshBtn) nfRefreshBtn.addEventListener("click", ()=> loadNotasFiscais());
function filtered(){
  return DATA.filter(d =>
    (!filters.resp.length || filters.resp.includes(d.resp)) &&
    (!filters.subreg.length || filters.subreg.includes(d.subreg)) &&
    (!filters.cidade.length || filters.cidade.includes(d.cidade)) &&
    (!filters.estacao.length || filters.estacao.includes(d.estacao)) &&
    (!filters.statuscoleta.length || filters.statuscoleta.includes(d.statusColeta)) &&
    (!filters.risco.length || filters.risco.includes(d.risco)) &&
    casaDop(d)
  );
}
// ==================== BUSCA POR DOP (barra do topo) ====================
// Campo "DOP" da barra de filtros: aceita o número do DOP (5803, "DOP 5803")
// ou parte do nome da agência. Vários de uma vez separados por vírgula ou ";".
// Vale para todas as abas que usam os filtros do topo (Resumo Geral,
// Desempenho, Detalhe, Base de Dados, Inbound Pós-Fechamento).
function dopTermos(txt){
  return String(txt||"").split(/[,;]+/).map(t=>t.trim()).filter(Boolean).map(t=>{
    const m = t.match(/^(?:dop\s*)?(\d+)/i);   // "5803", "DOP 5803", "5803 · IVP Adesivos"
    return m ? {num: m[1].replace(/^0+/,"") || "0"} : {txt: t.toLowerCase()};
  });
}
function casaDop(d){
  const termos = filters.dop;
  if(!termos || !termos.length) return true;
  const k = dopKey(d.dop).replace(/^0+/,"") || "0";
  const nome = (String(d.agencia||"") + " " + String(d.fantasia||"")).toLowerCase();
  return termos.some(t=> t.num ? k === t.num : nome.includes(t.txt));
}
function dopPreencherLista(){
  const dl = document.getElementById("f-dop-lista"); if(!dl) return;
  const vistos = new Set(), ops = [];
  DATA.forEach(d=>{
    const k = dopKey(d.dop); if(!k || vistos.has(k)) return; vistos.add(k);
    ops.push({k, txt: k + " · " + (d.agencia||"—") + (d.cidade && d.cidade!=="Não informado" ? " · " + d.cidade : "")});
  });
  ops.sort((a,b)=> (+a.k)-(+b.k));
  dl.innerHTML = ops.map(o=>`<option value="${esc(o.txt)}"></option>`).join("");
}
function dopAtualizarRotulo(){
  const inp = document.getElementById("f-dop"), lab = document.getElementById("f-dop-label");
  if(!inp || !lab) return;
  const ativo = filters.dop.length > 0;
  inp.classList.toggle("ativo", ativo);
  if(!ativo){ lab.textContent = "DOP"; return; }
  const n = new Set(DATA.filter(casaDop).map(d=>dopKey(d.dop))).size;
  lab.textContent = "DOP · " + (n ? n + (n===1 ? " encontrado" : " encontrados") : "nenhum encontrado");
}
(function(){
  const inp = document.getElementById("f-dop"); if(!inp) return;
  let t = null;
  const aplicar = ()=>{
    filters.dop = dopTermos(inp.value);
    dopAtualizarRotulo();
    document.dispatchEvent(new CustomEvent("filtros-mudaram"));
    if(DATA && DATA.length) renderAll();
  };
  inp.addEventListener("input", ()=>{ clearTimeout(t); t = setTimeout(aplicar, 350); });
  inp.addEventListener("keydown", e=>{ if(e.key==="Enter"){ clearTimeout(t); aplicar(); } if(e.key==="Escape"){ inp.value=""; clearTimeout(t); aplicar(); } });
  inp.addEventListener("search", ()=>{ clearTimeout(t); aplicar(); });   // botão "x" do campo
  const st = document.createElement("style");
  st.textContent = `
  .topbar .filter-dop input{ min-width:190px; height:34px; padding:0 10px; border:1px solid var(--border); border-radius:8px; background:var(--surface); color:var(--text-primary); font:inherit; font-size:13px; }
  .topbar .filter-dop input:focus{ outline:none; border-color:var(--brand); }
  .topbar .filter-dop input.ativo{ border-color:var(--brand); box-shadow:0 0 0 2px color-mix(in srgb, var(--brand) 18%, transparent); }`;
  document.head.appendChild(st);
})();
function alertIndicador(d){
  if(d.statusColeta && d.statusColeta.toUpperCase().includes("3+")) return {label:"Sem coleta", valor:"3+ dias"};
  if(d.horasSemColeta >= 20) return {label:"Sem coleta", valor: d.horasSemColeta.toFixed(0)+"h"};
  if(d.pctAtrasados >= 15) return {label:"% Atrasados", valor: d.pctAtrasados.toFixed(1)+"%"};
  if(d.backlogEnvelhecido > 0) return {label:"Backlog envelhecido", valor: String(d.backlogEnvelhecido)};
  if(d.backlogOps > 300) return {label:"Backlog Total", valor: d.backlogOps.toLocaleString("pt-BR")};
  return {label:"Risco Operacional", valor: d.risco};
}
// Cards principais — mesmo conjunto do painel de agências (backlog, coleta,
// FIFO/Same Day médios, volumes).
// ==================== BACKLOG AO VIVO (3 frentes) ====================
// Card "Backlog Total" do Resumo: soma Forward + RR + BSC Failed direto da
// planilha "Gestão da Rotina | PUDO" (?tipo=backlogresumo, BacklogResumo.gs).
// Mostra o que está nas agências AGORA, inclusive o que chegou hoje (D_0).
// O "BACKLOG TOTAL (OPS)" da BASE_TRATADA (backlog do fim do último dia)
// continua sendo usado nos alertas, no risco e nas tabelas por agência.
let BR_ROWS = null;   // [{frente, dop, agencia, resp, subreg, estacao, cidade, total, d0, d1}]
let BR_INFO = null;   // { atualizadoEm, frentes, frentesFaltando }
let BR_ERRO = false;  // true se a busca ao vivo falhou (aí o card mostra o número do fim do dia)
async function loadBacklogResumo(){
  try{
    const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
    const json = await fetchViaIframe(API_URL + sep + "tipo=backlogresumo", 90000);
    if(!json || !json.cols || !json.rows) throw new Error("resposta sem dados — confira se o BacklogResumo.gs foi publicado");
    BR_ROWS = json.rows.map(r=>{ const o={}; json.cols.forEach((c,i)=>o[c]=r[i]); return o; });
    BR_ERRO = false;
    BR_INFO = { atualizadoEm: json.atualizadoEm, frentes: json.frentes || [], frentesFaltando: json.frentesFaltando || [] };
    if(DATA.length) renderAll();
    if(DET_ATUAL && document.getElementById("sec-detalhe").classList.contains("active")) renderDetail(DET_ATUAL);
  } catch(err){
    console.error("Backlog ao vivo:", err);
    BR_ERRO = true;
    if(DATA.length) renderAll();
  }
}
// ==================== MIS SCAN (histórico) ====================
// Pacotes com mis scan por DOP/dia, gravados para sempre na aba
// HISTORICO_MIS_SCAN (MisScan.gs) e servidos por ?tipo=misscan.
// Resumo Geral: total do dia (o mais recente da base, ou o dia escolhido
// no filtro "Data"), respeitando os filtros do topo.
// Detalhe da Agência: total histórico do DOP + último dia com mis scan.
let MS_ROWS = null;   // [{data, semana, dop, agencia, resp, cidade, estacao, inbound, mis}]
let MS_ERRO = false;
async function loadMisScan(){
  try{
    const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
    // a aba de origem é grande: a 1ª leitura pode demorar (depois fica 10 min em cache)
    const json = await fetchViaIframe(API_URL + sep + "tipo=misscan", 180000);
    if(json && json.erro) throw new Error(json.erro);
    if(!json || !json.cols || !Array.isArray(json.rows)) throw new Error("resposta sem dados — confira se o MisScan.gs e o WebApp.gs novos foram publicados");
    MS_ROWS = json.rows.map(r=>{ const o={}; json.cols.forEach((c,i)=>o[c]=r[i]); o.mis=+o.mis||0; o.inbound=+o.inbound||0; return o; });
    MS_ERRO = false;
  } catch(err){
    console.error("Mis scan:", err);
    MS_ERRO = (err && err.message) || true;
  }
  if(DATA.length) renderAll();
  // se o Detalhe da Agência já estiver aberto, atualiza o card de mis scan dele
  const busca = document.getElementById("detail-search");
  if(busca && busca.value.trim()) busca.dispatchEvent(new Event("input"));
}
// Dia de referência: o escolhido no filtro "Data" ou o mais recente da base de mis scan
function misScanDiaRef(){
  if(!MS_ROWS || !MS_ROWS.length) return "";
  const dias = MS_ROWS.map(r=>r.data).filter(Boolean).sort();
  if(HIST_DIA){ const ate = dias.filter(d=>d<=HIST_DIA); return ate.length ? ate[ate.length-1] : ""; }
  return dias[dias.length-1];
}
// Card "Mis Scan" do Resumo Geral: sempre o dia anterior (D-1) — ou o dia
// anterior ao escolhido no filtro Data. Base: ?tipo=misscan (MisScanOps.gs,
// aba "Operação por DOP (DIA)" da planilha PUDO | Relatórios OPS).
function kpiCardMisScan(rows){
  if(!MS_ROWS) return {label:"Mis Scan", value: MS_ERRO ? "—" : "…", icon:"🔍",
    sub: MS_ERRO ? "base de mis scan indisponível" + (typeof MS_ERRO === "string" ? "<br><small>" + esc(MS_ERRO) + "</small>" : "") : "carregando…"};
  const dia = fdDiaD1();
  const dops = new Set(rows.map(d=>dopKey(d.dop)));
  const lista = MS_ROWS.filter(r => r.data===dia && r.mis>0 && dops.has(dopKey(r.dop)));
  const total = lista.reduce((s,r)=>s+r.mis,0);
  const inb = lista.reduce((s,r)=>s+r.inbound,0);
  const pior = lista.slice().sort((a,b)=>b.mis-a.mis)[0];
  const n = v => Math.round(v||0).toLocaleString("pt-BR");
  return {label:"Mis Scan" + (dia ? " ("+fmtDiaBR(dia)+")" : ""), value: n(total), icon:"🔍", cls: total>0?"warn":"",
    sub: total
      ? lista.length + (lista.length===1?" DOP":" DOPs") + (inb ? " · " + (total/inb*100).toFixed(1).replace(".",",") + "% do inbound" : "")
        + "<br>maior: DOP " + esc(pior.dop) + " <b>" + n(pior.mis) + "</b>"
      : "nenhum pacote com mis scan",
    title: "Pacotes com mis scan no dia (aba Operação por DOP (DIA)), gravados no histórico HISTORICO_MIS_SCAN."};
}
// ---------- filtro Dia / Semana (card do Resumo e quadro do Detalhe) ----------
const MS_VIEW = { resumo:{modo:"dia", per:""}, det:{modo:"dia", per:""} };
let MS_DET_DOP = null;
// Semana Shopee = semana ISO (seg–dom), igual à coluna WEEK da base
function msSemanaIso(iso){
  const p = String(iso).split("-");
  const d = new Date(Date.UTC(+p[0], +p[1]-1, +p[2]));
  const dia = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dia);
  const ini = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - ini) / 864e5 + 1) / 7);
}
function msSemana(r){ return String(r.semana!=null && r.semana!=="" ? r.semana : msSemanaIso(r.data)); }
function msChave(r, modo){ return modo==="semana" ? r.data.slice(0,4) + "-S" + msSemana(r) : r.data; }
function msRotulo(chave, modo){
  if(modo==="semana"){
    const dias = MS_ROWS.filter(r=>msChave(r,"semana")===chave).map(r=>r.data).sort();
    return "Semana " + chave.split("-S")[1] + (dias.length ? " (" + fmtDiaBR(dias[0]) + " a " + fmtDiaBR(dias[dias.length-1]) + ")" : "");
  }
  return histRotuloDia(chave);
}
function msPeriodos(modo){
  return [...new Set((MS_ROWS||[]).map(r=>msChave(r,modo)).filter(Boolean))].sort().reverse();
}
function msPeriodoAtual(key){
  const v = MS_VIEW[key], lista = msPeriodos(v.modo);
  if(!lista.includes(v.per)){
    // sem escolha: no modo dia segue o filtro "Data" do topo (se tiver esse dia), senão o mais recente
    v.per = (v.modo==="dia" && HIST_DIA && lista.includes(HIST_DIA)) ? HIST_DIA : (lista[0] || "");
  }
  return v.per;
}
function msControlesHtml(key, compacto){
  const v = MS_VIEW[key], per = msPeriodoAtual(key);
  const bt = compacto ? "padding:4px 10px; font-size:11.5px;" : "";
  const opts = msPeriodos(v.modo).map(p=>`<option value="${p}"${p===per?" selected":""}>${esc(msRotulo(p, v.modo))}</option>`).join("");
  return `<div class="sd-seg">
      <button style="${bt}" class="${v.modo==="dia"?"active":""}" onclick="msSetModo('${key}','dia')">Dia</button>
      <button style="${bt}" class="${v.modo==="semana"?"active":""}" onclick="msSetModo('${key}','semana')">Semana</button>
    </div>
    <select onchange="msSetPer('${key}',this.value)" style="${compacto?"font-size:11.5px; padding:3px 6px; max-width:100%;":"padding:7px 8px; font-size:12.5px;"} border:1px solid var(--border); border-radius:6px; background:var(--surface); color:var(--text-primary); font-family:inherit;">${opts}</select>`;
}
function msSetModo(key, modo){ MS_VIEW[key].modo = modo; MS_VIEW[key].per = ""; msAtualizarVisao(key); }
function msSetPer(key, per){ MS_VIEW[key].per = per; msAtualizarVisao(key); }
function msAtualizarVisao(key){
  if(key==="resumo") renderMisScanRanking(CURRENT_ROWS);
  else { const box = document.getElementById("ms-det-box"); if(box) box.innerHTML = msDetalheInner(MS_DET_DOP); }
}
// ---------- Resumo Geral: ranking por DOP ----------
function renderMisScanRanking(rows){
  const ctrl = document.getElementById("misscan-ctrl");
  const lista = document.getElementById("rank-misscan");
  const totEl = document.getElementById("misscan-total");
  const btn = document.getElementById("misscan-toggle-bottom");
  if(!lista) return;
  if(!MS_ROWS){
    ctrl.innerHTML = "";
    totEl.innerHTML = MS_ERRO ? "histórico indisponível" : "carregando…";
    lista.innerHTML = '<div class="empty-state">' + (MS_ERRO ? "Não foi possível ler o histórico de mis scan (confira a rota ?tipo=misscan no WebApp.gs)." : "Carregando histórico de mis scan…") + '</div>';
    if(btn) btn.style.display = "none";
    return;
  }
  ctrl.innerHTML = msControlesHtml("resumo");
  const v = MS_VIEW.resumo, per = msPeriodoAtual("resumo");
  const porDop = new Map((rows||[]).map(d=>[dopKey(d.dop), d]));
  const soma = {};
  MS_ROWS.forEach(r=>{
    if(r.mis<=0 || msChave(r, v.modo)!==per) return;
    const k = dopKey(r.dop);
    if(!porDop.has(k)) return;              // respeita os filtros do topo
    if(!soma[k]) soma[k] = {mis:0, inb:0, dias:0};
    soma[k].mis += r.mis; soma[k].inb += r.inbound; soma[k].dias++;
  });
  const todos = Object.keys(soma).map(k=>({d:porDop.get(k), ...soma[k]})).sort((a,b)=>b.mis-a.mis);
  const vis = expandState.misScan ? todos : todos.slice(0, 8);
  const tot = todos.reduce((s,x)=>s+x.mis,0);
  totEl.innerHTML = `${esc(per ? msRotulo(per, v.modo) : "—")}: <b>${tot.toLocaleString("pt-BR")}</b> ${tot===1?"pacote":"pacotes"}<span class="sep">·</span>${todos.length} ${todos.length===1?"DOP":"DOPs"}`;
  lista.innerHTML = vis.map((x,i)=>{
    const extra = (x.inb ? (x.mis/x.inb*100).toFixed(0) + "% do inbound" : "")
      + (v.modo==="semana" ? (x.inb ? " · " : "") + x.dias + (x.dias===1?" dia":" dias") : "");
    return rankRow(i, x.d, x.mis.toLocaleString("pt-BR") + (x.mis===1?" pacote":" pacotes"), x.mis>=50?"critical":"warning", extra);
  }).join("") || '<div class="empty-state">Nenhum pacote com mis scan nesse período.</div>';
  if(btn){
    btn.style.display = (todos.length > 8 || expandState.misScan) ? "" : "none";
    btn.textContent = expandState.misScan ? "− Mostrar só os 8 maiores" : "+ Ver todos os " + todos.length + " DOPs com mis scan";
    btn.classList.toggle("is-open", !!expandState.misScan);
  }
}
// ---------- Detalhe da Agência ----------
function misScanDetalheHtml(dop){
  MS_DET_DOP = dop;
  return `<div class="detail-item" id="ms-det-box">${msDetalheInner(dop)}</div>`;
}
function msDetalheInner(dop){
  const nota = t => `<div style="font-size:10px; color:var(--text-muted); margin-top:3px;">${t}</div>`;
  if(!MS_ROWS) return `<div class="l">Mis Scan</div><div class="v">—</div>${nota(MS_ERRO ? "histórico indisponível" : "carregando…")}`;
  const v = MS_VIEW.det, per = msPeriodoAtual("det");
  const k = dopKey(dop);
  const doDop = MS_ROWS.filter(r=>dopKey(r.dop)===k && r.mis>0);
  const noPer = doDop.filter(r=>msChave(r, v.modo)===per);
  const qtd = noPer.reduce((s,r)=>s+r.mis,0);
  const inb = noPer.reduce((s,r)=>s+r.inbound,0);
  const totHist = doDop.reduce((s,r)=>s+r.mis,0);
  const linha = (inb ? (qtd/inb*100).toFixed(1).replace(".",",") + "% do inbound · " : "")
    + "total histórico: <b>" + totHist.toLocaleString("pt-BR") + "</b>"
    + (doDop.length ? " em " + doDop.length + (doDop.length===1?" dia":" dias") : "");
  return `<div class="l">Mis Scan</div>
    <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; margin:6px 0;">${msControlesHtml("det", true)}</div>
    <div class="v">${qtd.toLocaleString("pt-BR")}${qtd ? (qtd===1?" pacote":" pacotes") : ""}</div>${nota(linha)}`;
}
// Soma o backlog ao vivo respeitando os filtros do topo. Sem filtro de
// sub-regional, vale o escopo do painel (as sub-regionais da BASE_TRATADA).
function backlogAoVivo(rows){
  if(!BR_ROWS || HIST_DIA) return null;
  const N = v => String(v==null?"":v).trim().toUpperCase();
  const conj = lista => new Set(lista.map(N));
  let subs = filters.subreg.length ? conj(filters.subreg) : conj(uniq("subreg"));
  subs.delete("NÃO INFORMADO"); subs.delete("");
  const resp = filters.resp.length ? conj(filters.resp) : null;
  const est = filters.estacao.length ? conj(filters.estacao) : null;
  const cid = filters.cidade.length ? conj(filters.cidade) : null;
  // Status de coleta e Risco só existem na BASE_TRATADA: nesses casos, vale a lista de DOPs filtrada
  const dops = (filters.statuscoleta.length || filters.risco.length || filters.dop.length) ? new Set(rows.map(d=>dopKey(d.dop))) : null;
  const r = { total:0, d0:0, d1:0, porFrente:{}, dops:new Set() };
  BR_ROWS.forEach(b=>{
    if(subs.size && !subs.has(N(b.subreg))) return;
    if(resp && !resp.has(N(b.resp))) return;
    if(est && !est.has(N(b.estacao))) return;
    if(cid && !cid.has(N(b.cidade))) return;
    if(dops && !dops.has(dopKey(b.dop))) return;
    r.total += b.total||0; r.d0 += b.d0||0; r.d1 += b.d1||0;
    r.porFrente[b.frente] = (r.porFrente[b.frente]||0) + (b.total||0);
    r.dops.add(dopKey(b.dop));
  });
  return r;
}
function kpiCardBacklog(rows){
  const vivo = backlogAoVivo(rows);
  if(!vivo){
    // ainda carregando (ou BacklogResumo.gs não publicado): mostra o número antigo da BASE_TRATADA
    const antigo = rows.reduce((s,d)=>s+d.backlogOps,0);
    return {label:"Backlog Total (OPS)", value: antigo.toLocaleString("pt-BR"), icon:"📦",
      sub: HIST_DIA ? "como estava na base salva desse dia" : (BR_ERRO ? "fim do último dia · total ao vivo indisponível" : "fim do último dia · carregando o total ao vivo…")};
  }
  const n = v => Math.round(v||0).toLocaleString("pt-BR");
  const frentes = (BR_INFO.frentes.length ? BR_INFO.frentes : Object.keys(vivo.porFrente))
    .map(f=> esc(f) + " <b>" + n(vivo.porFrente[f]) + "</b>").join(" · ");
  const hora = BR_INFO.atualizadoEm ? new Date(BR_INFO.atualizadoEm).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}) : "";
  const falta = BR_INFO.frentesFaltando.length ? "<br>⚠ não lida: " + esc(BR_INFO.frentesFaltando.join("; ")) : "";
  // backlog dos SELLERS: base da Coletas ao vivo (Tasks -Regional4, aba PUP's),
  // PUPs que não são DOP, com os filtros Sub-Regional e Estação do topo
  let sel = null;
  try{
    if(filters.dop.length) sel = 0;   // busca por DOP: seller não é DOP
    else if(CO_LOADED){
      const subs = filters.subreg || [], ests = filters.estacao || [];
      sel = CO_ROWS.filter(r=> !/^DOP/i.test(String(r.pup||"")) && !/^DOP/i.test(String(r.id||""))
        && (!subs.length || subs.includes(r.sub)) && (!ests.length || ests.includes(r.station)))
        .reduce((t,r)=> t + (+r.backlog||0), 0);
    }
  }catch(e){ sel = null; }
  return {label:"Backlog Total (DOPs + Sellers)", value: n(vivo.total + (sel||0)), icon:"📦",
    sub: "DOPs <b>" + n(vivo.total) + "</b> · Sellers <b>" + (filters.dop.length ? "—" : sel==null ? "…" : n(sel)) + "</b>"
      + "<br>" + frentes + "<br>hoje (D0) <b>" + n(vivo.d0) + "</b> · dias anteriores <b>" + n(vivo.d1) + "</b>"
      + "<br>" + n(vivo.dops.size) + (vivo.dops.size===1 ? " DOP" : " DOPs") + (hora ? " · lido às " + hora : "") + falta,
    title: "DOPs: backlog nas agências agora, somando as frentes (planilha Gestão da Rotina | PUDO). Sellers: backlog dos sellers na aba PUP's da planilha Tasks -Regional4 (Coletas ao vivo)."};
}
// ---- "sem coleta" do DIA ANTERIOR (D-1) — cards do Resumo Geral ----
function ontemDe(iso){ const p = iso.split("-"); const d = new Date(+p[0], +p[1]-1, +p[2]-1);
  return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }
// DOPs: base salva do dia anterior (HistoricoBase.gs, a mesma do filtro "Data",
// gravada no fim do dia) — DOP com STATUS COLETA diferente de "COLETOU".
// Só entram os DOPs que estão na tela (respeita os filtros do topo).
const DSC = { dados:{}, pend:{}, erro:{} };
function dscCarregar(dia){
  if(DSC.pend[dia] || DSC.dados[dia] || DSC.erro[dia]) return;
  DSC.pend[dia] = true;
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  fetchViaIframe(API_URL + sep + "tipo=basedia&dia=" + encodeURIComponent(dia), 60000).then(json=>{
    if(json && json.erro) throw new Error(json.erro);
    if(!json || !json.cols || !Array.isArray(json.rows) || Array.isArray(json)) throw new Error("resposta sem dados");
    const iSt = json.cols.indexOf("STATUS COLETA"), iDop = json.cols.indexOf("DOP");
    const m = new Map();
    json.rows.forEach(r=> m.set(dopKey(r[iDop]), String(r[iSt]||"")));
    DSC.dados[dia] = m;
  }).catch(err=>{ console.error("Dops sem coleta D-1:", err); DSC.erro[dia] = err.message || "erro"; })
    .finally(()=>{ delete DSC.pend[dia]; try{ if(DATA && DATA.length) renderKpis("kpi-grid", kpiCardsPrimary(CURRENT_ROWS || filtered())); }catch(e){} });
}
function kpiCardDopsSemColetaD1(rows){
  const dia = ontemDe(HIST_DIA || histHoje());
  const label = "Dops Sem Coleta (" + fmtDiaBR(dia) + ")";
  if(!DSC.dados[dia]){
    if(HIST_DIAS.length && HIST_DIAS.indexOf(dia) === -1) return {label, value:"—", icon:"🚚", sub:"sem base salva desse dia"};
    if(HIST_DIAS.length) dscCarregar(dia);
    return DSC.erro[dia] ? {label, value:"—", icon:"🚚", sub:"não consegui ler a base desse dia", title: DSC.erro[dia]}
                         : {label, value:"…", icon:"🚚", sub:"carregando…"};
  }
  const m = DSC.dados[dia];
  let tot = 0, sem = 0;
  new Set(rows.map(d=>dopKey(d.dop))).forEach(k=>{ if(!m.has(k)) return; tot++; if(!m.get(k).toUpperCase().includes("COLETOU")) sem++; });
  return {label, value: sdNum(sem), icon:"🚚", cls: sem>0?"warn":"",
    title:"DOPs que não tiveram coleta no dia anterior (base salva no fim do dia)."};
}
function kpiCardsPrimary(rows){
  // (os cards "% FIFO Médio (semana)" e "% Same Day (semana)" foram
  // retirados do Resumo Geral a pedido — ficam só os do dia)
  // "Hoje" usa os mesmos flags do dia (FIFO HOJE / SAME DAY) já usados no
  // Detalhe da Agência — aqui só agregamos a média entre as agências.
  const sdHojeMedio = SD_MAP ? sameDayPonderado(rows,"dia")
    : (rows.length? rows.reduce((s,d)=>s+d.sameDayFlag,0)/rows.length : 0);
  const sdLabelDia = SD_MAP && SD_INFO && SD_INFO.refDia ? "% Same Day ("+fmtDiaBR(SD_INFO.refDia)+")" : "% Same Day Médio (hoje)";
  return [
    kpiCardBacklog(rows),
    kpiCardDopsSemColetaD1(rows),
    kpiCardSellerSemColeta(),
    kpiCardFifoD1(rows),   // % FIFO do dia anterior (D-1), no lugar do FIFO do dia
    {label: sdLabelDia, value: SD_MAP ? pct1(sdHojeMedio) : pct0(sdHojeMedio), icon:"📅"},
    kpiCardForecast(),
  ];
  // (cards "Volume Outbound" e "Volume Inbound" retirados do Resumo Geral a pedido)
  // (card Mis Scan foi para a 2ª linha, junto com risco/atrasados/perdas,
  // para as duas linhas ficarem cheias: 6 cards em cima, 5 embaixo)
  // (card "Recebidos pós-coleta" retirado do Resumo Geral a pedido — o
  // ranking por DOP continua no card "Recebidos pós-coleta por DOP" e na aba Same Day)
}
// Card "Forecast x Coletado" do Resumo Geral: último dia fechado, mesma conta da
// aba Forecast x Coletado. Respeita o filtro Sub-Regional do topo.
function kpiCardForecast(){
  // (FC é declarado mais abaixo no arquivo; se o Resumo desenhar antes, cai aqui)
  try{ void FC; }catch(e){ return {label:"Forecast x Coletado", value:"…", icon:"🎯", sub:"carregando…"}; }
  if(!FC || !FC.rows || !FC.rows.length) return {label:"Forecast x Coletado", value:"…", icon:"🎯", sub:"carregando…"};
  if(filters.dop.length) return {label:"Forecast x Coletado", value:"—", icon:"🎯", sub:"é por station · não se aplica à busca por DOP"};
  const dia = fcUltimoFechado();
  // A planilha Forecast_reg4 escreve a sub diferente do painel (CO/N, MG02...),
  // então a sub de cada linha vem pela STATION (de/para do resto do painel);
  // se a station não aparecer no painel, compara o nome da sub "normalizado".
  const subs = filters.subreg || [], ests = filters.estacao || [];
  const stSub = {};
  try{ DATA.forEach(d=>{ if(d.estacao && d.subreg && d.subreg !== "Não informado" && !stSub[d.estacao]) stSub[d.estacao] = d.subreg; }); }catch(e){}
  const norm = v => String(v||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  const base = v => norm(String(v||"").split("/")[0]);
  const casaSub = r => {
    if(!subs.length) return true;
    if(stSub[r.station]) return subs.includes(stSub[r.station]);
    return subs.some(x=> norm(x)===norm(r.sub) || base(x)===base(r.sub));
  };
  const lista = FC.rows.filter(r=> r.dia===dia && casaSub(r) && (!ests.length || ests.includes(r.station)));
  const fc = lista.reduce((t,r)=>t+r.fc,0), col = lista.reduce((t,r)=>t+r.col,0);
  const ad = fcPct(col, fc);
  return {
    label: "Forecast x Coletado (" + fmtDiaBR(dia) + ")",
    value: fcPctTxt(ad), icon:"🎯",
    cls: ad==null ? "" : ad < FC_FAIXA.baixo ? "crit" : ad > FC_FAIXA.alto ? "warn" : "",
    sub: "Forecast <b>" + sdNum(fc) + "</b><br>Coletado <b>" + sdNum(col) + "</b>" + (subs.length || ests.length ? "<br>" + subs.concat(ests).join(", ") : ""),
    onClick: ()=>{ const it = document.querySelector('.nav-item[data-section="forecast"]'); if(it) it.click(); }
  };
}
// ==================== CRITICIDADE (regra combinada com a usuária) ====================
// Agência CRÍTICA = as 3 condições juntas:
//   1) mais de CRIT.diasSemColeta dias sem coleta (AGING SEM COLETA da BASE_TRATADA)
//   2) backlog acima de CRIT.backlogMin pacotes (BACKLOG TOTAL (OPS))
//   3) backlog atrasado afetando o FIFO há mais de CRIT.fifoDias dias
//      (pacotes em D4 ou mais, somando Forward/RR/BSC da "Gestão da Rotina | PUDO")
// Para mudar a regra, é só trocar os números abaixo.
const CRIT = { diasSemColeta: 2, backlogMin: 30, fifoDias: 3 };
let CRIT_FIFO = null;   // Map dopKey -> pacotes com mais de CRIT.fifoDias dias (null = ainda carregando)
function critMontarFifo(){
  const m = new Map();
  (BACKLOG_DATA||[]).forEach(b=>{
    const qtd = Object.entries(b.dias||{}).reduce((t,[k,v])=> (+k.replace("D_","")) > CRIT.fifoDias ? t + (+v||0) : t, 0);
    if(qtd > 0){ const k = dopKey(b.dop); m.set(k, (m.get(k)||0) + qtd); }
  });
  CRIT_FIFO = m;
}
function critDiasSemColeta(d){
  return Math.max(d.agingSemColeta||0, String(d.statusColeta||"").includes("3+") ? 3 : 0);
}
function critBacklog(d){ return d.backlogOps || d.backlog || 0; }
function critFifo(d){ return CRIT_FIFO ? (CRIT_FIFO.get(dopKey(d.dop)) || 0) : 0; }
function ehCritica(d){
  return critDiasSemColeta(d) > CRIT.diasSemColeta && critBacklog(d) > CRIT.backlogMin && critFifo(d) > 0;
}
const CRIT_TEXTO = "Agência é considerada CRÍTICA quando tem as 3 condições ao mesmo tempo:"
  + "<ul><li>mais de " + CRIT.diasSemColeta + " dias sem coleta;</li>"
  + "<li>backlog acima de " + CRIT.backlogMin + " pacotes;</li>"
  + "<li>backlog atrasado afetando o FIFO há mais de " + CRIT.fifoDias + " dias (pacotes em D" + (CRIT.fifoDias+1) + " ou mais).</li></ul>"
  + "Clique no card para ver a lista.";
let CRIT_ABERTO = false;
function renderCritPainel(rows){
  const grid = document.getElementById("kpi-grid-extra"); if(!grid) return;
  let el = document.getElementById("crit-painel");
  if(!el){ el = document.createElement("div"); el.id = "crit-painel"; el.className = "card crit-painel"; grid.insertAdjacentElement("afterend", el); }
  if(!CRIT_ABERTO){ el.style.display = "none"; return; }
  el.style.display = "";
  const lista = rows.filter(ehCritica).sort((a,b)=> critFifo(b)-critFifo(a) || critDiasSemColeta(b)-critDiasSemColeta(a));
  const n = v=> Math.round(v||0).toLocaleString("pt-BR");
  el.innerHTML = `<div class="card-head"><div class="card-title">🔴 Agências em risco crítico (${lista.length})</div><div class="card-link" id="crit-fechar">Fechar ✕</div></div>`
    + (!CRIT_FIFO ? '<div class="empty-state">Carregando o backlog por aging (FIFO)…</div>'
      : !lista.length ? '<div class="empty-state">Nenhuma agência atende às 3 condições agora.</div>'
      : `<div class="table-wrap"><table class="data"><thead><tr><th>Agência</th><th>DOP</th><th>Responsável</th><th>Dias sem coleta</th><th>Backlog</th><th>FIFO D${CRIT.fifoDias+1}+</th></tr></thead><tbody>`
        + lista.map(d=>`<tr><td><b>${esc(d.agencia)}</b><div class="alert-sub">${esc(d.cidade)}</div></td><td class="dop-strong">${esc(d.dop)}</td><td>${esc(d.resp)}</td>`
          + `<td><span class="badge critical"><span class="ic"></span>${critDiasSemColeta(d)} dias</span></td><td>${n(critBacklog(d))}</td><td><b style="color:var(--critical)">${n(critFifo(d))}</b> pct.</td></tr>`).join("")
        + `</tbody></table></div>`);
  const f = document.getElementById("crit-fechar");
  if(f) f.onclick = ()=>{ CRIT_ABERTO = false; renderCritPainel(rows); };
}

// Cards extras — indicadores próprios deste painel operacional (risco,
// atrasados), que não existem no painel de agências.
function kpiCardsSecondary(rows){
  const criticos = rows.filter(ehCritica).length;
  const perdasQtdTotal = rows.reduce((s,d)=>s+d.perdasQtd,0);
  const perdasValorTotal = rows.reduce((s,d)=>s+d.perdasValor,0);
  return [
    {label:"Agências em Risco Crítico", value: CRIT_FIFO ? criticos : "…", icon:"🔴", cls: criticos>0?"crit":"",
      sub: CRIT_FIFO ? (CRIT_ABERTO ? "clique para fechar a lista" : "clique para ver a lista") : "carregando backlog por aging…",
      info: CRIT_TEXTO,
      onClick: ()=>{ CRIT_ABERTO = !CRIT_ABERTO; renderAll(); }},
    kpiCardMisScan(rows),
    kpiCardOtp(),
    {label:"Pacotes Perdidos (Total)", value: perdasQtdTotal.toLocaleString("pt-BR"), icon:"📉", cls: perdasQtdTotal>0?"warn":""},
    {label:"Valor Perdido (R$)", value: perdasValorTotal.toLocaleString("pt-BR",{style:"currency",currency:"BRL"}), icon:"💸", cls: perdasValorTotal>0?"crit":""},
  ];
}
function renderKpis(targetId, cards){
  const el = document.getElementById(targetId);
  el.innerHTML = "";
  cards.forEach(k=>{
    const div = document.createElement("div");
    div.className = "kpi"+(k.cls?" "+k.cls:"");
    div.innerHTML = `<div class="kpi-label">${temaIcone(k.icon)} ${k.label}</div><div class="kpi-value">${k.value}</div>` + (k.sub ? `<div class="kpi-delta">${k.sub}</div>` : "");
    if(k.title) div.title = k.title;
    if(k.info){
      div.classList.add("has-info");
      div.querySelector(".kpi-label").insertAdjacentHTML("beforeend", `<span class="kpi-info" tabindex="0" aria-label="O que é considerado">i<span class="kpi-pop">${k.info}</span></span>`);
    }
    if(k.onClick){
      div.style.cursor = "pointer";
      div.addEventListener("click", ev=>{ ev.preventDefault(); ev.stopPropagation(); k.onClick(); });
    }
    if(k.goto){
      div.style.cursor = "pointer";
      div.title = "Clique para ver por DOP";
      div.onclick = ()=>{ const alvo = document.getElementById(k.goto); if(alvo) alvo.scrollIntoView({behavior:"smooth", block:"start"}); };
    }
    el.appendChild(div);
  });
}
const ALERTS_PREVIEW_COUNT = 8;
function renderAlerts(rows){
  const el = document.getElementById("alerts-list");
  const allAlerts = rows.filter(ehCritica)
    .sort((a,b)=> critFifo(b)-critFifo(a) || critDiasSemColeta(b)-critDiasSemColeta(a));
  const hasMore = allAlerts.length > ALERTS_PREVIEW_COUNT;
  const alerts = expandState.alerts ? allAlerts : allAlerts.slice(0, ALERTS_PREVIEW_COUNT);
  el.innerHTML = "";
  if(!alerts.length){ el.innerHTML = '<div class="empty-state">' + (CRIT_FIFO ? "Nenhuma agência em risco crítico no momento." : "Carregando backlog por aging (FIFO)…") + '</div>'; }
  alerts.forEach(d=>{
    const ind = {label:"Sem coleta " + critDiasSemColeta(d) + "d · FIFO D" + (CRIT.fifoDias+1) + "+",
      valor: Math.round(critFifo(d)).toLocaleString("pt-BR") + " de " + Math.round(critBacklog(d)).toLocaleString("pt-BR") + " pct."};
    const row = document.createElement("div");
    row.className = "alert-row";
    row.style.gridTemplateColumns = "3px 1.3fr 0.55fr 0.95fr 0.7fr";
    row.innerHTML = `<div class="alert-bar" style="background:var(--critical)"></div>
      <div><div class="alert-name">${d.agencia}</div><div class="alert-sub">${d.cidade}</div></div>
      <div>${d.dop}</div>
      <div>${ind.label}</div>
      <div>${ind.valor}</div>`;
    row.onclick = ()=> openDetail(d.dop);
    el.appendChild(row);
  });
  const top = document.getElementById("alerts-toggle-top");
  const bottom = document.getElementById("alerts-toggle-bottom");
  const showToggle = hasMore || expandState.alerts;
  if(top) top.style.display = showToggle ? "" : "none";
  if(bottom) bottom.style.display = showToggle ? "" : "none";
  if(top) top.textContent = expandState.alerts ? "Fechar ✕" : "Ver todas";
  if(bottom){
    bottom.textContent = expandState.alerts ? "− Fechar" : "+ Ver todas as alertas";
    bottom.classList.toggle("is-open", expandState.alerts);
  }
}
function donut(svgId, legendId, groups, colorFn){
  const svg = document.getElementById(svgId);
  const legend = document.getElementById(legendId);
  if(!svg || !legend) return;
  const total = groups.reduce((s,g)=>s+g.value,0) || 1;
  const cx=75, cy=75, r=58, rInner=34;
  let angle = -90;
  let paths = "";
  groups.forEach(g=>{
    const frac = g.value/total;
    const sweep = frac*360;
    const a0 = angle, a1 = angle+sweep;
    const large = sweep>180?1:0;
    const p0 = polar(cx,cy,r,a0), p1 = polar(cx,cy,r,a1);
    const p0i = polar(cx,cy,rInner,a0), p1i = polar(cx,cy,rInner,a1);
    paths += `<path d="M ${p0.x} ${p0.y} A ${r} ${r} 0 ${large} 1 ${p1.x} ${p1.y} L ${p1i.x} ${p1i.y} A ${rInner} ${rInner} 0 ${large} 0 ${p0i.x} ${p0i.y} Z" fill="${g.color}" stroke="var(--surface-2)" stroke-width="2"/>`;
    angle = a1;
  });
  svg.innerHTML = paths + `<text x="75" y="70" text-anchor="middle" font-size="20" font-weight="700" fill="var(--text-primary)">${total}</text><text x="75" y="86" text-anchor="middle" font-size="10" fill="var(--text-muted)">agências</text>`;
  legend.innerHTML = groups.map(g=>`<div class="legend-item"><span class="legend-swatch" style="background:${g.color}"></span>${g.label}<span class="legend-val">${g.value} (${((g.value/total)*100).toFixed(0)}%)</span></div>`).join("");
}
function polar(cx,cy,r,angleDeg){ const a=(angleDeg*Math.PI)/180; return {x:cx+r*Math.cos(a), y:cy+r*Math.sin(a)}; }
function groupCount(rows, field, mapClassColor){
  const m = {};
  rows.forEach(d=>{ const k=d[field]||"—"; m[k]=(m[k]||0)+1; });
  return Object.entries(m).map(([label,value])=>({label, value, color: mapClassColor(label)}))
    .sort((a,b)=>b.value-a.value);
}
function fifoBadgeClass(v){ return v>=0.95?"good":v>=0.85?"warning":"critical"; }
const RESUMO_PREVIEW_COUNT = 5;
function renderResumoToggle(topId, bottomId, stateKey, defaultLabel, hasMore){
  const top = document.getElementById(topId);
  const bottom = document.getElementById(bottomId);
  const isOpen = expandState[stateKey];
  const showToggle = hasMore || isOpen;
  if(top){ top.style.display = showToggle ? "" : "none"; top.textContent = isOpen ? "Fechar ✕" : defaultLabel; }
  if(bottom){
    bottom.style.display = showToggle ? "" : "none";
    bottom.textContent = isOpen ? "− Fechar" : "+ "+defaultLabel;
    bottom.classList.toggle("is-open", isOpen);
  }
}
// Semana de referência = a semana da linha mais recente da base (coluna DATA).
function semanaAtualDaBase(){
  let melhor = null, sem = null;
  DATA.forEach(d=>{
    if(!d.data || d.semana==="" || d.semana==null) return;
    const t = new Date(d.data).getTime();
    if(isNaN(t)) return;
    if(melhor===null || t > melhor){ melhor = t; sem = d.semana; }
  });
  return sem;
}
function renderRankLists(rows){
  // Tudo fica no Resumo Geral (a aba "Rankings" foi removida): preview curto
  // e o "Ver ranking completo" abre a lista inteira.
  const setHtml = (id, html)=>{ const el = document.getElementById(id); if(el) el.innerHTML = html; };
  // FIFO — só entram agências com leitura válida de FIFO na semana atual.
  // Quem não teve pacote elegível ("sem dados") ou cujo último registro é de
  // uma semana anterior fica de fora: não é 0%, é ausência de dado.
  const semAtual = semanaAtualDaBase();
  const fifoComDado = rows.filter(d=> d.fifoSemana!=null && (semAtual==null || String(d.semana)===String(semAtual)));
  const byFifoAll = [...fifoComDado].sort((a,b)=>a.fifoSemana-b.fifoSemana);
  const fifoTit = document.getElementById("fifo-rank-titulo");
  if(fifoTit) fifoTit.textContent = "📉 Ranking — Pior % FIFO (semana" + (semAtual!=null ? " " + semAtual : "") + ")";
  const fifoNota = document.getElementById("fifo-rank-nota");
  if(fifoNota){
    const fora = rows.length - fifoComDado.length;
    fifoNota.textContent = fora > 0 ? fora + (fora===1 ? " agência sem dados de FIFO na semana não entra" : " agências sem dados de FIFO na semana não entram") + " no ranking." : "";
    fifoNota.style.display = fora > 0 ? "" : "none";
  }
  const fifoPreview = expandState.fifoResumo ? byFifoAll : byFifoAll.slice(0, RESUMO_PREVIEW_COUNT);
  setHtml("rank-fifo-resumo", fifoPreview.map((d,i)=>rankRow(i,d,pct0(d.fifoSemana), fifoBadgeClass(d.fifoSemana))).join("") || emptyRow());
  renderResumoToggle("fifo-resumo-toggle-top","fifo-resumo-toggle-bottom","fifoResumo","Ver ranking completo", byFifoAll.length>RESUMO_PREVIEW_COUNT);
  // Same Day: ranqueia pelos pacotes que ficaram FORA do Same Day na semana
  // (é o que mais derruba o % da sub-regional). Ordenar só pelo % deixava no
  // topo DOP com 3 pacotes e 0%, que quase não pesa no resultado.
  const sdBase = SD_MAP ? rows.filter(d=>d.temSameDay) : rows;
  const foraSD = d => SD_MAP ? (d.sdOutSem||0) - (d.sdSdSem||0) : -d.sameDaySemana;
  const bySameDayAll = [...sdBase].sort((a,b)=>foraSD(b)-foraSD(a));
  const sdExtra = d => SD_MAP ? foraSD(d).toLocaleString("pt-BR")+" fora do SD" : null;
  const sdPreview = expandState.sdResumo ? bySameDayAll : bySameDayAll.slice(0, RESUMO_PREVIEW_COUNT);
  setHtml("rank-sameday-resumo", sdPreview.map((d,i)=>rankRow(i,d,pct1(d.sameDaySemana), fifoBadgeClass(d.sameDaySemana), sdExtra(d))).join("") || emptyRow());
  renderResumoToggle("sameday-resumo-toggle-top","sameday-resumo-toggle-bottom","sdResumo","Ver ranking completo", bySameDayAll.length>RESUMO_PREVIEW_COUNT);
  // Losses — ranqueia pela QUANTIDADE de pacotes perdidos (empate: maior valor); só agências com perda.
  const byLossesAll = rows.filter(d=>d.perdasQtd>0 || d.perdasValor>0).sort((a,b)=>(b.perdasQtd-a.perdasQtd) || (b.perdasValor-a.perdasValor));
  const byLosses = expandState.losses ? byLossesAll : byLossesAll.slice(0, 8);
  // Total de Losses do filtro atual (Estação, Sub-Regional, Responsável...). Sem filtro = total geral.
  const lossesTotalEl = document.getElementById("losses-total");
  if(lossesTotalEl){
    const qtdTot = rows.reduce((s,d)=>s+d.perdasQtd,0);
    const valTot = rows.reduce((s,d)=>s+d.perdasValor,0);
    const escopoLista = [filters.estacao, filters.subreg, filters.resp, filters.cidade].find(l=>l.length);
    const escopo = !escopoLista ? "Total geral" : (escopoLista.length===1 ? escopoLista[0] : escopoLista.length + " selecionados");
    lossesTotalEl.innerHTML = `${esc(escopo)}: <b>${qtdTot.toLocaleString("pt-BR")}</b> ${qtdTot===1?"pacote":"pacotes"}`
      + `<span class="sep">·</span><b>${valTot.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</b>`
      + `<span class="sep">·</span>${byLossesAll.length} ${byLossesAll.length===1?"DOP":"DOPs"}`;
  }
  setHtml("rank-losses", byLosses.map((d,i)=>rankRow(
    i, d,
    d.perdasQtd.toLocaleString("pt-BR") + (d.perdasQtd===1?" pacote":" pacotes"),
    d.perdasQtd>=10?"critical":d.perdasQtd>0?"warning":"good",
    d.perdasValor.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})
  )).join("") || emptyRow());
  // Recebidos pós-coleta por DOP (último dia fechado da base de Same Day)
  const posAll = rows.filter(d=>(d.sdPosColDia||0)>0).sort((a,b)=>b.sdPosColDia-a.sdPosColDia);
  const posVis = expandState.posColeta ? posAll : posAll.slice(0, 8);
  const posTotEl = document.getElementById("poscoleta-total");
  if(posTotEl){
    const tot = posAll.reduce((s,d)=>s+d.sdPosColDia,0);
    posTotEl.innerHTML = SD_MAP && SD_INFO && SD_INFO.refDia
      ? `${fmtDiaBR(SD_INFO.refDia)}: <b>${tot.toLocaleString("pt-BR")}</b> pacotes<span class="sep">·</span>${posAll.length} DOPs`
      : "carregando…";
  }
  setHtml("rank-poscoleta", posVis.map((d,i)=>{
    const pctInb = d.sdInbDia ? (d.sdPosColDia/d.sdInbDia*100).toFixed(0)+"% do inbound" : "";
    return rankRow(i, d, d.sdPosColDia.toLocaleString("pt-BR") + (d.sdPosColDia===1?" pacote":" pacotes"),
      d.sdPosColDia>=100?"critical":"warning", pctInb);
  }).join("") || (SD_MAP ? '<div class="empty-state">Nenhum pacote recebido depois da coleta.</div>' : emptyRow()));
  const posBtn = document.getElementById("poscoleta-toggle-bottom");
  if(posBtn){
    posBtn.style.display = (posAll.length > 8 || expandState.posColeta) ? "" : "none";
    posBtn.textContent = expandState.posColeta ? "− Mostrar só os 8 maiores" : "+ Ver todos os " + posAll.length + " DOPs";
    posBtn.classList.toggle("is-open", !!expandState.posColeta);
  }
  const lossesBtn = document.getElementById("losses-toggle-bottom");
  if(lossesBtn){
    lossesBtn.style.display = (byLossesAll.length > 8 || expandState.losses) ? "" : "none";
    lossesBtn.textContent = expandState.losses ? "− Mostrar só as 8 maiores" : "+ Ver todas as " + byLossesAll.length + " agências com perdas";
    lossesBtn.classList.toggle("is-open", !!expandState.losses);
  }
}
// Tabela "Dops sem coleta há mais tempo" — mesma lógica do painel de agências.
const SEM_COLETA_COLS = [
  {k:"agencia", l:"Agência"}, {k:"dop", l:"DOP"},
  {k:"ultimaColetaFmt", l:"Última Coleta"}, {k:"agingSemColeta", l:"Dias Sem Coleta"},
  {k:"horasSemColeta", l:"Horas Sem Coleta"}, {k:"backlogOps", l:"Backlog"}
];
function renderSemColetaTable(rows){
  // Junta o antigo "Mais horas sem coleta" (aba Rankings) com esta tabela:
  // ordena por dias sem coleta e, no empate, por horas.
  // Só entram DOPs sem coleta que TÊM backlog (sem pacote parado, não é problema)
  const allAging = rows.filter(d=>(d.agingSemColeta > 0 || d.horasSemColeta >= 24) && critBacklog(d) > 0)
    .sort((a,b)=>(b.agingSemColeta-a.agingSemColeta) || (b.horasSemColeta-a.horasSemColeta) || (critBacklog(b)-critBacklog(a)));
  const withAging = (expandState.semColeta ? allAging : allAging.slice(0,8))
    .map(d=> Object.assign({}, d, { ultimaColetaFmt: fmtDate(d.ultimaColeta), backlogOps: critBacklog(d) }));
  const totEl = document.getElementById("semcoleta-total");
  if(totEl) totEl.innerHTML = allAging.length ? `<b>${allAging.length}</b> ${allAging.length===1?"DOP":"DOPs"} sem coleta com backlog` : "";
  const scBtn = document.getElementById("semcoleta-toggle-bottom");
  if(scBtn){
    scBtn.style.display = (allAging.length > 8 || expandState.semColeta) ? "" : "none";
    scBtn.textContent = expandState.semColeta ? "− Mostrar só os 8 primeiros" : "+ Ver todos os " + allAging.length + " DOPs sem coleta com backlog";
    scBtn.classList.toggle("is-open", !!expandState.semColeta);
  }
  const el = document.getElementById("table-sem-coleta");
  if(!el) return;
  // NUNCA usar el.parentElement.innerHTML aqui — isso apaga o próprio elemento
  // #table-sem-coleta do DOM (ele é filho do parentElement substituído), e na
  // próxima vez que essa função rodar (auto-refresh, filtro mudando etc.)
  // document.getElementById volta null e quebra a atualização inteira do
  // painel silenciosamente. E como #table-sem-coleta é um <table>, um <div>
  // solto como innerHTML dele é HTML inválido (o navegador "foster-parenta"
  // pra fora da tabela) — por isso a mensagem vai numa <td>, não numa <div>.
  if(!withAging.length){
    el.innerHTML = '<tbody><tr><td colspan="' + SEM_COLETA_COLS.length + '" class="empty-state">Nenhuma DOP sem coleta com backlog parado.</td></tr></tbody>';
    return;
  }
  const thead = "<thead><tr>"+SEM_COLETA_COLS.map(c=>`<th>${c.l}</th>`).join("")+"</tr></thead>";
  const tbody = "<tbody>"+withAging.map(d=>{
    return "<tr onclick=\"openDetail("+JSON.stringify(d.dop)+")\">"+SEM_COLETA_COLS.map(c=>{
      let v = d[c.k];
      if(c.k==="dop") return `<td class="dop-strong">${v}</td>`;
      if(c.k==="agingSemColeta") return `<td><span class="badge ${v>=3?'critical':v>=2?'warning':'warning'}"><span class="ic"></span>${v} dia(s)</span></td>`;
      if(c.k==="horasSemColeta") return `<td>${(v||0).toFixed(0)}h</td>`;
      if(typeof v==="number") v = v.toLocaleString("pt-BR",{maximumFractionDigits:1});
      return `<td>${v}</td>`;
    }).join("")+"</tr>";
  }).join("")+"</tbody>";
  el.innerHTML = thead+tbody;
}
function emptyRow(){ return '<div class="empty-state">Sem dados para os filtros atuais.</div>'; }
function rankRow(i,d,val,cls,extra){
  const cols = extra!=null ? "18px 1.6fr 0.75fr 0.9fr" : "18px 1.6fr 0.9fr";
  const extraCol = extra!=null ? `<div style="text-align:right;color:var(--text-muted);font-size:11.5px">${extra}</div>` : "";
  return `<div class="alert-row" style="grid-template-columns:${cols};cursor:pointer" onclick="openDetail(${JSON.stringify(d.dop)})">
    <div class="rank-num">${i+1}</div>
    <div><div class="alert-name">${d.agencia}</div><div class="alert-sub">DOP ${d.dop} · ${d.cidade}</div></div>
    ${extraCol}
    <div style="text-align:right"><span class="badge ${cls}"><span class="ic"></span>${val}</span></div>
  </div>`;
}
const TABLE_COLS = [
  {k:"dop", l:"DOP"}, {k:"agencia", l:"Agência"}, {k:"cidade", l:"Cidade"}, {k:"resp", l:"Responsável"},
  {k:"backlogOps", l:"Backlog"},
  {k:"fifoSemana", l:"% FIFO Semana", fmt:pctFifo}, {k:"fifoHojeFlag", l:"% FIFO Hoje", fmt:pct0},
  {k:"sameDaySemana", l:"% Same Day Semana", fmt:pct0}, {k:"sameDayFlag", l:"% Same Day Hoje", fmt:pct0},
  {k:"perdasQtd", l:"Pacotes Perdidos"}, {k:"risco", l:"Risco", badge:riskClass}, {k:"statusColeta", l:"Coleta", badge:coletaClass}, {k:"status", l:"Status", badge:riskClass}
];
let sortState = { key:"backlogOps", dir:-1 };
function renderTable(targetId, rows, cols, sortKeyState){
  const el = document.getElementById(targetId);
  const st = sortKeyState;
  const sorted = [...rows].sort((a,b)=>{
    let va=a[st.key], vb=b[st.key];
    if(typeof va === "string") return va.localeCompare(vb)*st.dir;
    return (va-vb)*st.dir;
  });
  const thead = "<thead><tr>"+cols.map(c=>`<th data-key="${c.k}">${c.l} ${st.key===c.k?(st.dir===1?'<span class="sort-ind">▲</span>':'<span class="sort-ind">▼</span>'):''}</th>`).join("")+"</tr></thead>";
  const tbody = "<tbody>"+sorted.map(d=>{
    return "<tr onclick=\"openDetail("+JSON.stringify(d.dop)+")\">"+cols.map(c=>{
      let v = d[c.k];
      if(c.fmt) v = c.fmt(v);
      if(c.badge){ const cls=c.badge(v); return `<td><span class="badge ${cls}"><span class="ic"></span>${v}</span></td>`; }
      if(c.k==="dop") return `<td class="dop-strong">${v}</td>`;
      if(typeof v==="number") v = v.toLocaleString("pt-BR",{maximumFractionDigits:1});
      return `<td>${v}</td>`;
    }).join("")+"</tr>";
  }).join("")+"</tbody>";
  el.innerHTML = thead+tbody;
  el.querySelectorAll("th").forEach(th=>{
    th.onclick = ()=>{
      const k = th.dataset.key;
      if(st.key===k) st.dir*=-1; else { st.key=k; st.dir=1; }
      renderTable(targetId, rows, cols, st);
    };
  });
}
const BASE_COLS = [
  {k:"dop", l:"DOP"}, {k:"agencia", l:"Agência"}, {k:"resp", l:"Responsável"}, {k:"cidade", l:"Cidade"}, {k:"estado", l:"Estado"},
  {k:"subreg", l:"Sub-Regional"}, {k:"estacao", l:"Estação"}, {k:"backlog", l:"Backlog"}, {k:"backlogOps", l:"Backlog OPS"},
  {k:"inbound", l:"Inbound"}, {k:"outbound", l:"Outbound"},
  {k:"fifoSemana", l:"% FIFO Semana", fmt:pctFifo}, {k:"fifoHojeFlag", l:"% FIFO Hoje", fmt:pct0},
  {k:"sameDaySemana", l:"% Same Day Semana", fmt:pct0}, {k:"sameDayFlag", l:"% Same Day Hoje", fmt:pct0},
  {k:"pctAtrasados", l:"% Atrasados"}, {k:"horasSemColeta", l:"Hs sem coleta"}, {k:"risco", l:"Risco", badge:riskClass},
  {k:"statusColeta", l:"Status Coleta", badge:coletaClass}, {k:"status", l:"Status", badge:riskClass}
];
let baseSortState = { key:"dop", dir:1 };
let gestaoSortState = { key:"backlogOps", dir:-1 };
function fmtDate(iso){
  if(!iso) return "—";
  // texto "dd/MM/yyyy HH:mm" (formato brasileiro): new Date() leria como mês/dia
  const br = String(iso).trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[ T]+(\d{1,2}):(\d{2}))?/);
  const d = br ? new Date(+br[3], +br[2]-1, +br[1], +(br[4]||0), +(br[5]||0)) : new Date(iso);
  if(isNaN(d)) return iso;
  return d.toLocaleString("pt-BR", {day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"});
}
function openDetail(dop){
  const d = DATA.find(x=>String(x.dop)===String(dop));
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.remove("active"));
  document.querySelector('.nav-item[data-section="detalhe"]').classList.add("active");
  document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));
  document.getElementById("sec-detalhe").classList.add("active");
  atualizarFiltrosTopo("detalhe");
  document.getElementById("detail-search").value = d ? d.agencia : "";
  renderDetail(d);
}
// Backlog AO VIVO de um DOP: soma Forward + RR + BSC Failed (mesma fonte do card
// "Backlog Total" do Resumo). null = base ao vivo ainda não carregou / falhou.
function backlogVivoDop(dop){
  if(!BR_ROWS || HIST_DIA) return null;
  const k = dopKey(dop), o = { total:0, d0:0, d1:0, porFrente:{}, achou:false };
  BR_ROWS.forEach(b => { if(dopKey(b.dop) !== k) return; o.achou = true; o.total += +b.total || 0; o.d0 += +b.d0 || 0; o.d1 += +b.d1 || 0; o.porFrente[b.frente] = (o.porFrente[b.frente] || 0) + (+b.total || 0); });
  return o;
}
let DET_ATUAL = null;
function renderDetail(d){
  const card = document.getElementById("detail-card");
  DET_ATUAL = d || null;
  if(!d){ card.innerHTML = '<div class="empty-state">Nenhuma agência encontrada.</div>'; return; }
  // Se esse DOP tiver dado na planilha de frente (Forward/RR/BSC Failed),
  // "Backlog Envelhecido" e "% Atrasados" vêm de lá em vez da BASE_TRATADA —
  // é a fonte mais atual pros DOPs que ela já está acompanhando por lá.
  const bInfo = backlogInfoForDop(d.dop);
  const pctAtrasadosValor = bInfo ? backlogPctAtrasadosFrente(bInfo) : d.pctAtrasados;
  const fonteNotaAtrasados = bInfo ? `<div style="font-size:10px; color:var(--text-muted); margin-top:3px;">Análise de Backlog · ${bInfo.frente}</div>` : "";
  // Envelhecido é o TOTAL somando todas as frentes onde esse DOP aparece
  // (normalmente só uma, mas soma certo se aparecer em mais de uma), com o
  // detalhamento por frente logo abaixo — mesmo se algumas frentes derem 0.
  const bMatches = backlogAllMatchesForDop(d.dop);
  const envelhecidoPorFrente = bMatches.length ? backlogEnvelhecidoPorFrente(bMatches) : null;
  const backlogEnvelhecidoValor = envelhecidoPorFrente
    ? Object.values(envelhecidoPorFrente).reduce((s,v)=>s+v,0)
    : d.backlogEnvelhecido;
  const envelhecidoBreakdownHtml = envelhecidoPorFrente
    ? `<div class="backlog-envelhecido-breakdown">${backlogEnvelhecidoBreakdownHtml(envelhecidoPorFrente)}</div>`
    : "";
  card.innerHTML = `
    <div class="detail-header">
      <div class="dopid">${d.dop}</div>
      <div>
        <div class="name">${d.agencia}</div>
        <div class="sub">${d.cidade} — ${d.estado} · Responsável: ${d.resp} · Estação ${d.estacao}</div>
      </div>
      <div style="margin-left:auto; display:flex; gap:8px;">
        <span class="badge ${riskClass(d.risco)}"><span class="ic"></span>${d.risco}</span>
        <span class="badge ${riskClass(d.status)}"><span class="ic"></span>${d.status}</span>
      </div>
    </div>
    <div class="detail-grid">
      ${(() => {
        const nota = t => `<div style="font-size:10px; color:var(--text-muted); margin-top:3px;">${t}</div>`;
        const bv = backlogVivoDop(d.dop);
        if(!bv) return `<div class="detail-item"><div class="l">Backlog Total (OPS)</div><div class="v">${d.backlogOps.toLocaleString("pt-BR")}</div>${nota(HIST_DIA ? "como estava na base salva desse dia" : BR_ERRO ? "fim do último dia · total ao vivo indisponível" : "fim do último dia · carregando o total ao vivo…")}</div>`;
        const fr = Object.keys(bv.porFrente).map(f => esc(f) + " " + bv.porFrente[f].toLocaleString("pt-BR")).join(" · ");
        return `<div class="detail-item"><div class="l">Backlog Total (ao vivo)</div><div class="v">${bv.total.toLocaleString("pt-BR")}</div>${nota(bv.achou ? fr + (bv.d0 ? " · " + bv.d0.toLocaleString("pt-BR") + " de hoje (D0)" : "") : "DOP sem pacotes nas abas Forward/RR/BSC")}${nota("fim do último dia (BASE_TRATADA): " + d.backlogOps.toLocaleString("pt-BR"))}</div>`;
      })()}
      <div class="detail-item"><div class="l">% FIFO Semana</div><div class="v">${pctFifo(d.fifoSemana)}</div></div>
      <div class="detail-item"><div class="l">% FIFO Hoje</div><div class="v">${pct0(d.fifoHojeFlag)}</div></div>
      <div class="detail-item"><div class="l">% Same Day Semana</div><div class="v">${pct0(d.sameDaySemana)}</div></div>
      <div class="detail-item"><div class="l">% Same Day Hoje</div><div class="v">${pct0(d.sameDayFlag)}</div></div>
      <div class="detail-item"><div class="l">Inbound / Outbound</div><div class="v">${d.inbound.toLocaleString("pt-BR")} / ${d.outbound.toLocaleString("pt-BR")}</div></div>
      <div class="detail-item"><div class="l">% Atrasados</div><div class="v">${pctAtrasadosValor.toFixed(1)}%</div>${fonteNotaAtrasados}</div>
      <div class="detail-item detail-item-wide"><div class="l">Backlog Envelhecido</div><div class="v">${backlogEnvelhecidoValor.toLocaleString("pt-BR")}</div>${envelhecidoBreakdownHtml}</div>
      <div class="detail-item"><div class="l">Pacotes Perdidos</div><div class="v">${d.perdasQtd}</div></div>
      <div class="detail-item"><div class="l">Valor Perdido</div><div class="v">${d.perdasValor.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</div></div>
      <div class="detail-item"><div class="l">Status Coleta</div><div class="v" style="font-size:13px">${d.statusColeta}</div></div>
      <div class="detail-item"><div class="l">Horas sem coleta</div><div class="v">${d.horasSemColeta.toFixed(1)}h</div></div>
      <div class="detail-item"><div class="l">Última Coleta</div><div class="v" style="font-size:13px">${fmtDate(d.ultimaColeta)}</div></div>
      <div class="detail-item"><div class="l">Atualizado em</div><div class="v" style="font-size:13px">${fmtDate(d.data)}</div></div>
      ${misScanDetalheHtml(d.dop)}
    </div>`;
}
document.getElementById("detail-search").addEventListener("input", e=>{
  const q = e.target.value.trim().toLowerCase();
  if(!q){ document.getElementById("detail-card").innerHTML = '<div class="empty-state">Busque uma agência pelo DOP ou nome para ver o detalhe completo.</div>'; return; }
  const qd = q.replace(/^dop/, "");
  const d = DATA.find(x => String(x.dop).toLowerCase()===q || (dopKey(qd) && /^\d+$/.test(qd) && dopKey(x.dop)===dopKey(qd))) || DATA.find(x => x.agencia.toLowerCase().includes(q) || x.fantasia.toLowerCase().includes(q));
  renderDetail(d);
});
function renderGestaoPills(){
  const el = document.getElementById("gestao-pills");
  const names = uniq("resp");
  el.innerHTML = "";
  names.forEach(n=>{
    const p = document.createElement("div");
    p.className = "pill"+(filters.gestaoResp===n?" active":"");
    p.textContent = n;
    p.onclick = ()=>{ filters.gestaoResp = filters.gestaoResp===n?null:n; renderAll(); };
    el.appendChild(p);
  });
}
function renderAll(){
  const rows = filtered();
  CURRENT_ROWS = rows;
  renderKpis("kpi-grid", kpiCardsPrimary(rows));
  renderKpis("kpi-grid-extra", kpiCardsSecondary(rows));
  renderCritPainel(rows);
  renderAlerts(rows);
  // (gráficos de rosca de Risco, Status de Coleta e Cidade removidos do Resumo Geral)
  renderRankLists(rows);
  renderMisScanRanking(rows);
  renderSemColetaTable(rows);
  renderTable("table-desempenho", rows, TABLE_COLS, sortState);
  renderTable("table-base", rows, BASE_COLS, baseSortState);
  // (aba "Minha Gestão" removida — o filtro "Responsável" do topo faz o mesmo em todas as abas)
  const dates = rows.map(d=>d.data).filter(Boolean).sort();
  const last = dates[dates.length-1];
  document.getElementById("update-chip").title = "Última linha atualizada na planilha: " + (last ? fmtDate(last) : "—");
  // Se o Histórico Pós-Fechamento já foi carregado, atualiza o ranking dele
  // também — os filtros do topo (Responsável, Estação, etc.) devem valer
  // pra ele igual valem pro resto do painel.
  if(HIST_LOADED) renderHistoricoRanking();
  // Mesma lógica pra Análise de Backlog, já carregada ou não.
  if(BACKLOG_LOADED) renderBacklogAnalise(backlogSearchInput ? backlogSearchInput.value : "");
}
// nav
// Filtros do topo (Responsável, Sub-Regional, Data, Estação, Status Coleta,
// Risco) só valem para Resumo Geral, Desempenho, Detalhe, Análise de Backlog,
// Base de Dados e Histórico Pós-Fechamento. Nas abas com filtro próprio
// (Same Day, Lead Time, Alocações, Pagamentos, CRM) eles ficam escondidos.
const SECOES_SEM_FILTRO_TOPO = ["excelencia", "coletas", "stuck", "planosab", "otp", "losses", "wbr", "sameday", "leadtime", "volume", "forecast", "backlogloja", "alocacoes", "loja", "nss", "notasfiscais", "crm", "justificativas"];
function atualizarFiltrosTopo(secao){
  const esconder = SECOES_SEM_FILTRO_TOPO.includes(secao);
  document.querySelectorAll(".topbar > .filter").forEach(f=> f.style.display = esconder ? "none" : "");
  const mb = document.getElementById("mobile-filter-btn");
  if(mb) mb.style.display = esconder ? "none" : "";
  if(esconder) document.body.classList.remove("filtros-abertos");
  subirFiltrosDaAba(esconder ? secao : "");
}
// Nas abas com filtro próprio, a barra de filtros da aba sobe para a faixa do
// topo (no lugar dos filtros gerais, que ficam escondidos). Ao sair da aba, ela
// volta para o lugar de origem. No celular fica onde sempre esteve.
let TB_MOVIDA = null, TB_LUGAR = null, TB_SECAO = "";
function subirFiltrosDaAba(secao){
  TB_SECAO = secao;
  if(TB_MOVIDA){
    TB_LUGAR.parentNode.insertBefore(TB_MOVIDA, TB_LUGAR);
    TB_LUGAR.remove(); TB_MOVIDA.classList.remove("no-topo");
    document.querySelector(".topbar").classList.remove("com-filtro-aba");
    TB_MOVIDA = TB_LUGAR = null;
  }
  if(!secao || window.innerWidth <= 820) return;
  const sec = document.getElementById("sec-" + secao);
  const bar = sec && sec.querySelector(":scope > .sd-toolbar");
  const spacer = document.querySelector(".topbar > .spacer");
  if(!bar || !spacer) return;
  TB_LUGAR = document.createElement("span"); TB_LUGAR.hidden = true;
  bar.parentNode.insertBefore(TB_LUGAR, bar);
  spacer.parentNode.insertBefore(bar, spacer);
  bar.classList.add("no-topo");
  document.querySelector(".topbar").classList.add("com-filtro-aba");
  TB_MOVIDA = bar;
}
let tbResize;
window.addEventListener("resize", ()=>{ clearTimeout(tbResize); tbResize = setTimeout(()=>{
  const deveSubir = !!TB_SECAO && window.innerWidth > 820;
  if(deveSubir !== !!TB_MOVIDA) subirFiltrosDaAba(TB_SECAO);
}, 200); });
document.querySelectorAll(".nav-item").forEach(item=>{
  item.addEventListener("click", ()=>{
    atualizarFiltrosTopo(item.dataset.section);
    document.querySelectorAll(".nav-item").forEach(n=>n.classList.remove("active"));
    item.classList.add("active");
    document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));
    document.getElementById("sec-"+item.dataset.section).classList.add("active");
    if(item.dataset.section === "historico" && !HIST_LOADED){ loadHistorico(); }
    if(item.dataset.section === "sameday" && SD_ROWS.length){ renderSameDaySection(); }
    if(item.dataset.section === "leadtime"){ if(!LT_LOADED || (!LT_BUSCOU && !LT_PENDENTE)) loadLeadTime(); if(LT_LOADED) renderLeadTime(); }
    if(item.dataset.section === "backlog" && !BACKLOG_LOADED){ loadBacklogAnalise(); }
    if(item.dataset.section === "notasfiscais" && !NF_LOADED){ loadNotasFiscais(); }
    if(item.dataset.section === "crm"){ if(CRM_LOADED) renderCrm(); else if(CRM_LOADING){ const l = document.getElementById("crm-loading"); if(l){ l.innerHTML = loaderHtml("Carregando a CRM…"); l.style.display = ""; } } else loadCrm(); }
    if(item.dataset.section === "alocacoes"){ if(!AL_LOADED) loadAlocacoes(); else renderAlocacoes(); }
    if(item.dataset.section === "loja"){ if(!LD_LOADED) loadLoja(); else renderLoja(); }
    if(item.dataset.section === "nss"){ if(!NSS_LOADED) loadNss(); else { renderNss(); loadNss(true); } }
    if(item.dataset.section === "coletas"){ if(!CO_LOADED) loadColetas(); else { renderColetas(); if(!CO_PEND && CO_META.em && Date.now() - new Date(CO_META.em).getTime() > CO_REFRESH_MS) loadColetas(true); } }
    if(item.dataset.section === "losses"){ if(!LS) loadLosses(); else { renderLosses(); if(!LS_PEND && lsVelho()) loadLosses(true); } }
    if(item.dataset.section === "planosab"){ if(!PS) loadPlanoSab(); else { renderPlanoSab(); if(!PS_PEND && psVelho()) loadPlanoSab(true); } }
    if(item.dataset.section === "stuck"){ if(!ST) loadStuck(); else { renderStuck(); if(!ST_PEND && stVelho()) loadStuck(true); } }
    if(item.dataset.section === "excelencia"){ if(!EXC) loadExc(); else { renderExc(); if(!EXC_PEND && EXC.em && Date.now() - new Date(EXC.em).getTime() > 10*60*1000) loadExc(); } }
    if(item.dataset.section === "otp"){ if(!OTP) loadOtp(); else { renderOtp(); if(!OTP_PEND && otpVelho()) loadOtp(true); } }
    if(item.dataset.section === "backlogloja"){ if(!BL_LOADED) loadBacklogLoja(); else renderBacklogLoja(); }
    if(item.dataset.section === "volume"){ if(!VC_LOADED){ if(!VC_PEND) loadVolume(); } else renderVolume(); }
    if(item.dataset.section === "wbr"){ if(WBR) renderWbr(); else loadWbr(); }
    if(item.dataset.section === "justificativas"){ juAbrirAba(); }
    if(item.dataset.section === "forecast"){ if(!FC_LOADED) loadForecast(); else renderForecast(); }
  });
});
document.querySelectorAll("[data-goto]").forEach(el=>{
  el.addEventListener("click", ()=>{
    document.querySelector('.nav-item[data-section="'+el.dataset.goto+'"]').click();
  });
});
// ==================== MENU LATERAL EM GRUPOS ====================
// Menu compacto: só o grupo da aba aberta fica expandido; os outros ficam
// fechados e abrem pela seta (abrir um fecha os demais). Assim o menu fica
// curto e o rodapé com quem está acessando fica sempre à vista.
(function(){
  const grupos = [...document.querySelectorAll(".nav-group")];
  const abrir = (g, sim)=> g.classList.toggle("open", sim);
  const soEste = g=> grupos.forEach(x=> abrir(x, x === g));
  grupos.forEach(g=>{
    abrir(g, !!g.querySelector(".nav-item.active"));
    g.querySelector(".nav-group-head").addEventListener("click", ()=>{
      if(g.classList.contains("open")) abrir(g, false); else soEste(g);
    });
  });
  // ao trocar de aba (pelo menu ou por um atalho do painel): marca o grupo dela
  // e, se a aba mudou, deixa só o grupo dela aberto
  let ultimaAtiva = null;
  const marcar = ()=>{
    let gAtivo = null;
    grupos.forEach(g=>{
      const ativo = !!g.querySelector(".nav-item.active");
      g.classList.toggle("has-active", ativo);
      if(ativo) gAtivo = g;
    });
    const atual = document.querySelector(".sidebar .nav-item.active");
    if(atual !== ultimaAtiva){ ultimaAtiva = atual; if(gAtivo) soEste(gAtivo); }
  };
  document.querySelectorAll(".nav-item").forEach(n=> n.addEventListener("click", ()=> setTimeout(marcar, 0)));
  new MutationObserver(marcar).observe(document.getElementById("sidebar"), {subtree:true, attributes:true, attributeFilter:["class"]});
  marcar();
  // bolinha vermelha no grupo fechado quando algum item tem pendência (badge > 0)
  const alertas = ()=> grupos.forEach(g=>{
    const tem = [...g.querySelectorAll(".nav-badge")].some(b=> Number(b.textContent) > 0);
    g.classList.toggle("has-alert", tem);
  });
  document.querySelectorAll(".nav-group .nav-badge").forEach(b=> new MutationObserver(alertas).observe(b, {childList:true, characterData:true, subtree:true}));
  alertas();
  // busca
  const busca = document.getElementById("nav-search");
  const vazio = document.getElementById("nav-empty");
  const norm = t=> String(t||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  busca.addEventListener("input", ()=>{
    const q = norm(busca.value.trim());
    let achou = 0;
    grupos.forEach(g=>{
      const nomeGrupo = norm(g.querySelector(".nav-group-name").textContent);
      let n = 0;
      g.querySelectorAll(".nav-item").forEach(it=>{
        const ok = !q || nomeGrupo.includes(q) || norm(it.textContent).includes(q);
        it.classList.toggle("nav-hidden", !ok); if(ok) n++;
      });
      g.classList.toggle("nav-hidden", n === 0);
      g.classList.toggle("searching", !!q && n > 0);
      achou += n;
    });
    vazio.style.display = q && !achou ? "block" : "none";
  });
  busca.addEventListener("keydown", e=>{
    if(e.key === "Enter"){
      const primeiro = document.querySelector(".nav-item:not(.nav-hidden)");
      if(primeiro){ primeiro.click(); busca.value = ""; busca.dispatchEvent(new Event("input")); busca.blur(); }
    } else if(e.key === "Escape"){ busca.value = ""; busca.dispatchEvent(new Event("input")); }
  });
})();
// Toggles "ver todas / ver ranking completo" ↔ "fechar" dos cards do Resumo
// Geral — reaproveita os dados já filtrados (CURRENT_ROWS), sem precisar
// refazer todo o renderAll().
wireExpandToggle("alerts-toggle-top","alerts-toggle-bottom","alerts", ()=> renderAlerts(CURRENT_ROWS));
wireExpandToggle("fifo-resumo-toggle-top","fifo-resumo-toggle-bottom","fifoResumo", ()=> renderRankLists(CURRENT_ROWS));
wireExpandToggle("sameday-resumo-toggle-top","sameday-resumo-toggle-bottom","sdResumo", ()=> renderRankLists(CURRENT_ROWS));
wireExpandToggle("losses-toggle-top","losses-toggle-bottom","losses", ()=> renderRankLists(CURRENT_ROWS));
wireExpandToggle("semcoleta-toggle-top","semcoleta-toggle-bottom","semColeta", ()=> renderSemColetaTable(CURRENT_ROWS));
wireExpandToggle("poscoleta-toggle-top","poscoleta-toggle-bottom","posColeta", ()=> renderRankLists(CURRENT_ROWS));
wireExpandToggle("misscan-toggle-top","misscan-toggle-bottom","misScan", ()=> renderMisScanRanking(CURRENT_ROWS));
// ==================== ABA SAME DAY (gráficos + ranking por agência) ====================
// Tudo aqui vem da base do Data Studio (SD_ROWS / SD_TREND) e tem filtros
// próprios (Sub-regional / Station / Responsável), pra poder comparar todas
// as sub-regionais mesmo quando o topo do painel está filtrado.
const sdView = { ini:"", subreg:"", station:"", resp:"", busca:"", showAllStations:false, showAllRank:false,
  sort:{ key:"fora", dir:-1 } };
const SD_RANK_PREVIEW = 25, SD_STATION_PREVIEW = 12;
function esc(v){ return String(v==null?"":v).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function sdNum(n){ return Math.round(n||0).toLocaleString("pt-BR"); }
function sdPct(v){ return ((v||0)*100).toFixed(2).replace(".",",")+"%"; }
// a aba usa sempre as colunas "D" = soma do período escolhido no calendário
function sdSuf(){ return "D"; }
function sdVal(r,k){ return r[k+sdSuf()] || 0; }
function sdSalvar(){ try{ localStorage.setItem("sdView", JSON.stringify({subreg:sdView.subreg, station:sdView.station, resp:sdView.resp})); }catch(e){} }
(function sdCarregarPrefs(){
  try{ const p = JSON.parse(localStorage.getItem("sdView")||"null"); if(p) Object.assign(sdView, p); else sdView.subreg = "__default__"; }
  catch(e){ sdView.subreg = "__default__"; }
})();
// Filtra as linhas pelos filtros da aba, ignorando os que estão em "skip"
function sdFiltrar(rows, skip){
  skip = skip || [];
  return rows.filter(r=>
    (skip.includes("subreg") || !sdView.subreg || r.subreg===sdView.subreg) &&
    (skip.includes("station") || !sdView.station || r.station===sdView.station) &&
    (skip.includes("resp") || !sdView.resp || r.resp===sdView.resp));
}
function sdAgrupar(rows, campo){
  const g = {};
  rows.forEach(r=>{
    const k = (campo==="_todos") ? "_todos" : (r[campo] || "—");
    const o = g[k] || (g[k] = {label:k, inb:0, out:0, sd:0, next:0, posCol:0, posFech:0, dops:0});
    o.inb += sdVal(r,"inb"); o.out += sdVal(r,"out"); o.sd += sdVal(r,"sd");
    o.next += sdVal(r,"next"); o.posCol += sdVal(r,"posCol"); o.posFech += sdVal(r,"posFech");
    if(sdVal(r,"out")>0) o.dops++;
  });
  return Object.values(g).filter(o=>o.out>0).map(o=>Object.assign(o, {pct:o.sd/o.out}));
}
function sdTotais(rows){ return sdAgrupar(rows, "_todos")[0] || {inb:0,out:0,sd:0,next:0,posCol:0,posFech:0,dops:0,pct:0}; }
function sdOptions(id, values, atual){
  const sel = document.getElementById(id); if(!sel) return;
  const vazio = sel.dataset.empty || "Todos";
  sel.innerHTML = `<option value="">${vazio}</option>` + values.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join("");
  sel.value = values.includes(atual) ? atual : "";
}
function sdInitFiltros(){
  if(!SD_ROWS.length) return;
  if(sdView.subreg==="__default__"){
    sdView.subreg = SD_ROWS.some(r=>r.subreg==="CO") ? "CO" : "";
  }
  sdAtualizarFiltros();
}
function sdAtualizarFiltros(){
  const u = (rows,k)=>[...new Set(rows.map(r=>r[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
  const subregs = u(SD_ROWS,"subreg");
  if(sdView.subreg && !subregs.includes(sdView.subreg)) sdView.subreg = "";
  sdOptions("sd-f-subreg", subregs, sdView.subreg);
  const stations = u(sdFiltrar(SD_ROWS,["station","resp"]),"station");
  if(sdView.station && !stations.includes(sdView.station)) sdView.station = "";
  sdOptions("sd-f-station", stations, sdView.station);
  const resps = u(sdFiltrar(SD_ROWS,["resp"]),"resp");
  if(sdView.resp && !resps.includes(sdView.resp)) sdView.resp = "";
  sdOptions("sd-f-resp", resps, sdView.resp);
  document.querySelectorAll("#sd-periodo button").forEach(b=>b.classList.toggle("active", b.dataset.p===sdPresetAtual()));
}
function sdSet(campo, valor){
  sdView[campo] = valor;
  if(campo==="subreg"){ sdView.station = ""; sdView.showAllStations = false; }
  sdView.showAllRank = false;
  sdAtualizarFiltros(); sdSalvar(); renderSameDaySection();
}
["subreg","station","resp"].forEach(k=>{
  const el = document.getElementById("sd-f-"+k);
  if(el) el.addEventListener("change", e=> sdSet(k, e.target.value));
});
document.querySelectorAll("#sd-periodo button").forEach(b=>{
  b.addEventListener("click", ()=>{ const r = sdPreset(b.dataset.p); if(r) sdCarregarPeriodo(r[0], r[1]); });
});
const sdLimparBtn = document.getElementById("sd-limpar");
if(sdLimparBtn) sdLimparBtn.addEventListener("click", ()=>{
  sdView.subreg=""; sdView.station=""; sdView.resp=""; sdView.busca="";
  const b=document.getElementById("sd-busca"); if(b) b.value="";
  sdAtualizarFiltros(); sdSalvar();
  if(SD_SEC_INFO && (SD_SEC_INFO.periodoIni!==SD_SEC_INFO.ultimoDia || SD_SEC_INFO.periodoFim!==SD_SEC_INFO.ultimoDia)) sdCarregarPeriodo(SD_SEC_INFO.ultimoDia, SD_SEC_INFO.ultimoDia);
  else renderSameDaySection();
});
const sdBuscaInput = document.getElementById("sd-busca");
if(sdBuscaInput) sdBuscaInput.addEventListener("input", e=>{ sdView.busca = e.target.value.trim().toLowerCase(); sdView.showAllRank=false; renderSdRanking(); });

// ---- tooltip ----
let sdTipEl = null;
function sdTip(html, ev){
  if(!sdTipEl){ sdTipEl = document.createElement("div"); sdTipEl.className = "sd-tip"; document.body.appendChild(sdTipEl); }
  if(!html){ sdTipEl.style.display = "none"; return; }
  sdTipEl.innerHTML = html; sdTipEl.style.display = "block";
  const w = sdTipEl.offsetWidth, h = sdTipEl.offsetHeight;
  let x = ev.clientX + 14, y = ev.clientY + 14;
  if(x + w > window.innerWidth - 8) x = ev.clientX - w - 14;
  if(y + h > window.innerHeight - 8) y = ev.clientY - h - 14;
  sdTipEl.style.left = x + "px"; sdTipEl.style.top = y + "px";
}
function sdTipHtml(titulo, o, opts){
  opts = opts || {};
  return `<div class="t">${esc(titulo)}</div>
    <div class="r">Same Day <b>${sdPct(o.pct)}</b></div>
    <div class="r">Pickup <b>${sdNum(o.out)}</b></div>
    <div class="r">Pickup Same Day <b>${sdNum(o.sd)}</b></div>
    <div class="r">Fora do Same Day <b>${sdNum(o.out-o.sd)}</b></div>
    ${opts.semNext ? "" : `<div class="r">Recebidos pós-coleta <b>${sdNum(o.posCol)}</b></div>`}
    ${opts.semNext ? "" : `<div class="r">Next day <b>${sdNum(o.next)}</b></div>`}
    ${o.dops!=null && !opts.semDops ? `<div class="r">DOPs <b>${sdNum(o.dops)}</b></div>` : ""}`;
}

// ---- barras horizontais (sub-regional / station) ----
// Barra = % Same Day (eixo 0–100%). Linha tracejada = % do conjunto todo,
// pra ver de cara quem está abaixo da média.
function sdBarras(elId, grupos, selecionado, onClick, refPct, refLabel){
  const el = document.getElementById(elId); if(!el) return;
  if(!grupos.length){ el.innerHTML = '<div class="empty-state">Sem dados para esse filtro.</div>'; return; }
  el.innerHTML = grupos.map((g,i)=>{
    const cls = g.label===selecionado ? "sel" : (selecionado ? "dim" : "");
    return `<div class="sd-bar-row ${cls}" data-i="${i}">
      <div class="sd-bar-label" title="${esc(g.label)}">${esc(g.label)}</div>
      <div class="sd-bar-track"><div class="sd-bar-fill" style="width:${(g.pct*100).toFixed(2)}%"></div>
        ${refPct!=null?`<div class="sd-bar-ref" style="left:${(refPct*100).toFixed(2)}%"></div>`:""}</div>
      <div class="sd-bar-val">${sdPct(g.pct)}</div>
    </div>`;
  }).join("");
  el.querySelectorAll(".sd-bar-row").forEach(row=>{
    const g = grupos[+row.dataset.i];
    const ref = refPct!=null ? `<div class="r" style="margin-top:4px;border-top:1px solid var(--border);padding-top:4px">${esc(refLabel||"Média")} <b>${sdPct(refPct)}</b></div>` : "";
    row.addEventListener("mousemove", ev=> sdTip(sdTipHtml(g.label, g) + ref, ev));
    row.addEventListener("mouseleave", ()=> sdTip(null));
    row.addEventListener("click", ()=>{ sdTip(null); onClick(g.label); });
  });
}

// ---- linha de evolução diária ----
function sdTrend(){
  const el = document.getElementById("sd-chart-trend"); if(!el) return;
  const porDia = {};
  sdFiltrar(SD_TREND).forEach(t=>{ const o = porDia[t.dia] || (porDia[t.dia] = {out:0, sd:0}); o.out += t.out; o.sd += t.sd; });
  const dias = ((SD_SEC_INFO && SD_SEC_INFO.dias && SD_SEC_INFO.dias.length) ? SD_SEC_INFO.dias : Object.keys(porDia).sort())
    .filter(d=>porDia[d] && porDia[d].out>0);
  const hint = document.getElementById("sd-trend-hint");
  if(hint) hint.textContent = "últimos " + dias.length + " dias com coleta · " + sdEscopoTexto();
  if(dias.length < 2){ el.innerHTML = '<div class="empty-state">Poucos dias com dados para esse filtro.</div>'; return; }
  const pts = dias.map(d=>({dia:d, out:porDia[d].out, sd:porDia[d].sd, pct:porDia[d].sd/porDia[d].out}));
  const W = Math.max(320, el.clientWidth || 600), H = el.clientHeight || 220;
  const m = {l:44, r:20, t:22, b:26};
  const iw = W-m.l-m.r, ih = H-m.t-m.b;
  let lo = Math.min(...pts.map(p=>p.pct)), hi = Math.max(...pts.map(p=>p.pct));
  lo = Math.max(0, Math.floor((lo-0.02)*20)/20); hi = Math.min(1, Math.ceil((hi+0.01)*20)/20);
  if(hi-lo < 0.05) hi = Math.min(1, lo+0.05);
  const x = i => m.l + i*iw/(pts.length-1);
  const y = v => m.t + ih - (v-lo)/(hi-lo)*ih;
  const ticks = []; for(let v=lo; v<=hi+1e-9; v+=0.05) ticks.push(v);
  const path = pts.map((p,i)=>(i?"L":"M")+x(i).toFixed(1)+","+y(p.pct).toFixed(1)).join(" ");
  const passo = Math.ceil(pts.length/8);
  const ult = pts[pts.length-1];
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Evolução diária do Same Day">
    ${ticks.map(v=>`<line x1="${m.l}" x2="${W-m.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--grid)" stroke-width="1"/>
      <text x="${m.l-8}" y="${y(v)+4}" text-anchor="end">${Math.round(v*100)}%</text>`).join("")}
    ${pts.map((p,i)=> (i%passo===0 || i===pts.length-1) ? `<text x="${x(i)}" y="${H-6}" text-anchor="middle">${fmtDiaBR(p.dia)}</text>` : "").join("")}
    <path d="${path}" fill="none" stroke="var(--brand)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    ${pts.map((p,i)=>`<circle class="sd-pt" data-i="${i}" cx="${x(i)}" cy="${y(p.pct)}" r="4" fill="var(--brand)" stroke="var(--surface-2)" stroke-width="2"/>`).join("")}
    <text x="${x(pts.length-1)}" y="${y(ult.pct)-10}" text-anchor="end" style="fill:var(--text-primary);font-weight:700">${sdPct(ult.pct)}</text>
    <line class="sd-cross" x1="0" x2="0" y1="${m.t}" y2="${m.t+ih}" stroke="var(--text-muted)" stroke-dasharray="3 3" style="display:none"/>
    <rect class="sd-hit" x="${m.l-10}" y="${m.t}" width="${iw+20}" height="${ih}" fill="transparent"/>
  </svg>`;
  const svg = el.querySelector("svg"), hit = el.querySelector(".sd-hit"), cross = el.querySelector(".sd-cross");
  hit.addEventListener("mousemove", ev=>{
    const r = svg.getBoundingClientRect();
    const px = (ev.clientX - r.left) * (W / r.width);
    const i = Math.max(0, Math.min(pts.length-1, Math.round((px-m.l)/(iw/(pts.length-1)))));
    const p = pts[i];
    cross.setAttribute("x1", x(i)); cross.setAttribute("x2", x(i)); cross.style.display = "";
    el.querySelectorAll(".sd-pt").forEach(c=>c.setAttribute("r", +c.dataset.i===i ? 6 : 4));
    const [a,mm,d] = p.dia.split("-");
    sdTip(sdTipHtml(d+"/"+mm+"/"+a, p, {semNext:true, semDops:true}), ev);
  });
  hit.addEventListener("mouseleave", ()=>{ cross.style.display = "none"; el.querySelectorAll(".sd-pt").forEach(c=>c.setAttribute("r",4)); sdTip(null); });
}
let sdResizeT;
window.addEventListener("resize", ()=>{ clearTimeout(sdResizeT); sdResizeT = setTimeout(()=>{ if(SD_ROWS.length) sdTrend(); }, 200); });

function sdEscopoTexto(){
  const p = [];
  if(sdView.subreg) p.push(sdView.subreg);
  if(sdView.station) p.push(sdView.station);
  if(sdView.resp) p.push(sdView.resp);
  return p.length ? p.join(" · ") : "Regional 4";
}
function sdPeriodoTexto(){
  const I = SD_SEC_INFO; if(!I) return "";
  if(I.periodoIni===I.periodoFim) return "dia " + fmtDiaBR(I.periodoFim);
  return fmtDiaBR(I.periodoIni) + " a " + fmtDiaBR(I.periodoFim) + " (" + I.diasNoPeriodo + " dias com coleta)";
}
// ---- calendário (data início / data fim) ----
// Transforma a resposta do Apps Script nos dados da aba
function sdAplicarDadosSecao(json){
  SD_ROWS = json.rows.map(r=>{ const o={}; json.cols.forEach((c,i)=>o[c]=r[i]); return o; });
  SD_TREND = (json.trend||[]).map(r=>{ const o={}; (json.trendCols||[]).forEach((c,i)=>o[c]=r[i]); return o; });
  const fim = json.periodoFim || json.refDia;
  SD_CACHE_DATAS[(json.periodoIni || json.refDia) + "_" + fim] = json;
  SD_SEC_INFO = { refDia: json.refDia, ultimoDia: json.ultimoDia || json.refDia,
    periodoIni: json.periodoIni || json.refDia, periodoFim: fim, diasNoPeriodo: json.diasNoPeriodo || 1,
    semana: json.semana, semanaIni: json.semanaIni, semanaFim: json.semanaFim,
    dias: json.dias || [], diasDisponiveis: json.diasDisponiveis || [], diasPendentes: json.diasPendentes || [],
    // colunas de "último bip" (horários) que o SameDay.gs achou na planilha: [{k:"bip1", nome:"cabeçalho"}, ...]
    bips: Array.isArray(json.bips) ? json.bips.filter(b=>b && b.k && json.cols.indexOf(b.k) >= 0) : [] };
  const disp = SD_SEC_INFO.diasDisponiveis;
  ["sd-f-ini","sd-f-fim"].forEach(id=>{
    const inp = document.getElementById(id); if(!inp) return;
    if(disp.length){ inp.min = disp[0]; inp.max = disp[disp.length-1]; }
  });
  const a = document.getElementById("sd-f-ini"), b = document.getElementById("sd-f-fim");
  if(a) a.value = SD_SEC_INFO.periodoIni || "";
  if(b) b.value = SD_SEC_INFO.periodoFim || "";
  document.querySelectorAll("#sd-periodo button").forEach(bt=>bt.classList.toggle("active", bt.dataset.p===sdPresetAtual()));
}
// Atalhos: Último dia / Semana / 7 dias / Mês (sempre a partir do último dia com dados)
function sdPreset(tipo){
  const I = SD_SEC_INFO; if(!I) return null;
  const disp = I.diasDisponiveis || [], ult = I.ultimoDia;
  if(!ult) return null;
  if(tipo==="dia") return [ult, ult];
  if(tipo==="7d"){ const ds = disp.filter(d=>d<=ult).slice(-7); return [ds[0]||ult, ult]; }
  if(tipo==="mes") return [ult.slice(0,8)+"01", ult];
  if(tipo==="semana"){
    // segunda-feira da semana do último dia
    const d = new Date(ult+"T12:00:00"); const dow = (d.getDay()+6)%7; d.setDate(d.getDate()-dow);
    return [d.toISOString().slice(0,10), ult];
  }
  return null;
}
function sdPresetAtual(){
  const I = SD_SEC_INFO; if(!I) return "dia";
  for(const t of ["dia","semana","7d","mes"]){
    const r = sdPreset(t); if(!r) continue;
    const ini = (I.diasDisponiveis||[]).filter(d=>d>=r[0] && d<=r[1])[0];
    if(ini===I.periodoIni && r[1]===I.periodoFim) return t;
  }
  return "";
}
const SD_CACHE_DATAS = {};
async function sdCarregarPeriodo(ini, fim){
  if(!ini && !fim) return;
  ini = ini || fim; fim = fim || ini;
  if(ini > fim){ const t = ini; ini = fim; fim = t; }
  const sub = document.getElementById("sd-subtitle");
  const ultimo = SD_SEC_INFO && SD_SEC_INFO.ultimoDia;
  sdView.ini = (ini===ultimo && fim===ultimo) ? "" : ini;
  if(sub) sub.textContent = "— carregando " + (ini===fim ? fmtDiaBR(ini) : fmtDiaBR(ini) + " a " + fmtDiaBR(fim)) + "…";
  const chave = ini + "_" + fim;
  try{
    let json = SD_CACHE_DATAS[chave];
    if(!json){
      const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
      json = await fetchViaIframe(API_URL + sep + "tipo=sameday&ini=" + encodeURIComponent(ini) + "&fim=" + encodeURIComponent(fim), 90000);
      if(!json || !json.rows) throw new Error("resposta sem dados");
      SD_CACHE_DATAS[chave] = json;
    }
    sdAplicarDadosSecao(json);
    sdView.showAllRank = false; sdView.showAllStations = false;
    sdAtualizarFiltros();
    renderSameDaySection();
    if(json.periodoIni && (json.periodoIni!==ini || json.periodoFim!==fim) && sub)
      sub.textContent += " (ajustado para os dias com coleta)";
  } catch(err){
    console.error("Same Day (período):", err);
    if(sub) sub.textContent = "— não foi possível carregar o período (" + err.message + ")";
    if(SD_SEC_INFO){
      const a = document.getElementById("sd-f-ini"), b = document.getElementById("sd-f-fim");
      if(a) a.value = SD_SEC_INFO.periodoIni; if(b) b.value = SD_SEC_INFO.periodoFim;
    }
  }
}
["sd-f-ini","sd-f-fim"].forEach(id=>{
  const el = document.getElementById(id);
  if(el) el.addEventListener("change", ()=>{
    const a = document.getElementById("sd-f-ini").value, b = document.getElementById("sd-f-fim").value;
    if(a || b) sdCarregarPeriodo(a, b);
  });
});

// ---- ranking por agência ----
// Mesmas colunas do "Ranking DOP" do Data Studio, + "Fora do SD"
// (pickup − pickup same day), que é o que derruba o %. % Impacto segue a
// regra do Data Studio: inbound pós-coleta do DOP ÷ total do filtro.
const SD_RANK_COLS = [
  {k:"pos", l:"#", num:true, nosort:true},
  {k:"dop", l:"DOP"}, {k:"nome", l:"Agência"}, {k:"station", l:"Station"}, {k:"resp", l:"Responsável"},
  {k:"inb", l:"Inbound", num:true}, {k:"out", l:"Pickup", num:true}, {k:"sd", l:"Pickup SD", num:true},
  {k:"pct", l:"Same Day", num:true}, {k:"fora", l:"Fora do SD", num:true},
  {k:"posCol", l:"Inb. pós-coleta", num:true}, {k:"next", l:"Next day", num:true}, {k:"impacto", l:"% Impacto", num:true}
];
// Colunas de horário ("último bip"), só quando o SameDay.gs manda. O título é
// o próprio cabeçalho da planilha. Num período de vários dias, o horário é o
// do dia mais recente do período em que a agência tem horário registrado.
function sdBipCols(){
  const bips = (SD_SEC_INFO && SD_SEC_INFO.bips) || [];
  const variosDias = SD_SEC_INFO && SD_SEC_INFO.periodoIni !== SD_SEC_INFO.periodoFim;
  return bips.map(b=>{
    const nome = String(b.nome || b.k);
    return { k:b.k, l: nome.length>24 ? nome.slice(0,23)+"…" : nome, num:true, hora:true,
      tip: nome + (variosDias ? " — horário do dia mais recente do período com registro" : "") };
  });
}
// ---- exportar o Ranking por Agência (Excel / Google Sheets) ----
// Exporta exatamente o que o ranking está mostrando: filtros do topo, busca e
// ordenação aplicados, mas com TODAS as agências (não só as primeiras da tela).
let SD_RANK_EXPORT = null, SD_XLSX_PROMESSA = null;
function sdExpLinhas(){
  const E = SD_RANK_EXPORT; if(!E || !E.rows.length) return null;
  const cab = E.cols.map(c=>c.k==="pos" ? "#" : (c.tip ? c.tip.split(" — ")[0] : c.l));
  const val = (c,r,i)=>{
    switch(c.k){
      case "pos": return i+1;
      case "pct": return r.out ? r.sd/r.out : 0;
      case "impacto": return r.impacto;
      case "dop": case "nome": case "station": case "resp": return r[c.k]||"";
      default: return c.hora ? (r[c.k]||"") : (r[c.k]||0);
    }
  };
  const linhas = E.rows.map((r,i)=> E.cols.map(c=>val(c,r,i)));
  const t = E.tot;
  const total = E.cols.map(c=>({nome:"Total (" + E.rows.length + " agências)", inb:t.inb, out:t.out, sd:t.sd, pct:t.out?t.sd/t.out:0, fora:t.fora, posCol:t.posCol, next:t.next, impacto:1}[c.k] ?? ""));
  return { cab, linhas, total, pctCols: E.cols.map((c,j)=> (c.k==="pct"||c.k==="impacto") ? j : -1).filter(j=>j>=0) };
}
function sdExpNomeArquivo(ext){
  const i = SD_SEC_INFO || {};
  const per = i.periodoIni && i.periodoFim ? (i.periodoIni===i.periodoFim ? i.periodoIni : i.periodoIni + "_a_" + i.periodoFim) : histHoje();
  return "same_day_ranking_" + per + "." + ext;
}
function sdExpTitulo(){
  const sub = (document.getElementById("sd-subtitle")||{}).textContent || "";
  return { titulo: "Same Day — Ranking por Agência", sub: sub.replace(/^—\s*/,"") };
}
function sdCarregarXlsx(){
  if(window.XLSX) return Promise.resolve(window.XLSX);
  if(SD_XLSX_PROMESSA) return SD_XLSX_PROMESSA;
  SD_XLSX_PROMESSA = new Promise((ok, falha)=>{
    const sc = document.createElement("script");
    sc.src = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";
    sc.onload = ()=> window.XLSX ? ok(window.XLSX) : falha(new Error("biblioteca não carregou"));
    sc.onerror = ()=>{ SD_XLSX_PROMESSA = null; falha(new Error("sem acesso à biblioteca do Excel")); };
    document.head.appendChild(sc);
  });
  return SD_XLSX_PROMESSA;
}
// se a biblioteca do Excel não carregar (rede bloqueada), baixa um CSV que abre no Excel
function sdExpCsv(d){
  const q = v => { const s = typeof v==="number" ? String(v).replace(".",",") : String(v==null?"":v); return /[;"\n]/.test(s) ? '"' + s.replace(/"/g,'""') + '"' : s; };
  const fmt = (l)=> l.map((v,j)=> d.pctCols.includes(j) && typeof v==="number" ? (v*100).toFixed(2).replace(".",",") + "%" : q(v)).join(";");
  const txt = "﻿" + d.cab.map(q).join(";") + "\n" + d.linhas.map(fmt).join("\n") + "\n" + fmt(d.total);
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], {type:"text/csv;charset=utf-8"}));
  a.download = sdExpNomeArquivo("csv"); document.body.appendChild(a); a.click();
  setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
async function sdExportarExcel(){
  const d = sdExpLinhas(); if(!d){ alertaRapido("Nada para exportar com esse filtro."); return; }
  const btn = document.getElementById("sd-exp-xlsx"), txt = btn.textContent;
  btn.disabled = true; btn.textContent = "Gerando…";
  try{
    const X = await sdCarregarXlsx();
    const T = sdExpTitulo();
    const aoa = [[T.titulo], [T.sub], [], d.cab, ...d.linhas, d.total];
    const ws = X.utils.aoa_to_sheet(aoa);
    const ini = 4;                                   // 1ª linha de dados (0-based)
    for(let r = ini; r < aoa.length; r++) d.pctCols.forEach(c=>{ const ref = X.utils.encode_cell({r, c}); if(ws[ref] && typeof ws[ref].v==="number") ws[ref].z = "0.00%"; });
    ws["!cols"] = d.cab.map((h,j)=>({ wch: Math.min(45, Math.max(String(h).length, ...d.linhas.slice(0,300).map(l=>String(l[j]).length)) + 2) }));
    ws["!autofilter"] = { ref: X.utils.encode_range({s:{r:3,c:0}, e:{r:3 + d.linhas.length, c:d.cab.length-1}}) };
    const wb = X.utils.book_new(); X.utils.book_append_sheet(wb, ws, "Ranking Same Day");
    X.writeFile(wb, sdExpNomeArquivo("xlsx"));
  }catch(e){
    console.warn("Excel:", e); sdExpCsv(d);
  }finally{ btn.disabled = false; btn.textContent = txt; }
}
// Manda o ranking para o Apps Script (rota POST tipo=exportsheets, arquivo
// ExportarSheets.gs), que cria uma planilha Google formatada e devolve o link.
// A aba nova é aberta já no clique (senão o navegador bloqueia como pop-up)
// e recebe o endereço da planilha quando ela fica pronta.
function postViaIframe(url, campos, timeoutMs){
  return new Promise((resolve, reject)=>{
    const rid = "r" + Date.now() + "_" + Math.random().toString(36).slice(2);
    const nome = "post_" + rid;
    const iframe = document.createElement("iframe"); iframe.name = nome; iframe.style.display = "none";
    const form = document.createElement("form"); form.method = "POST"; form.action = url; form.target = nome; form.style.display = "none";
    Object.entries(Object.assign({}, campos, { embed:"1", rid })).forEach(([k,v])=>{
      const inp = document.createElement("input"); inp.type = "hidden"; inp.name = k; inp.value = v; form.appendChild(inp);
    });
    let feito = false;
    const fim = ()=>{ window.removeEventListener("message", onMsg); clearTimeout(timer); iframe.remove(); form.remove(); };
    function onMsg(ev){
      if(!ev.data || ev.data.source !== "bi-operacional-shopee" || ev.data.rid !== rid || feito) return;
      feito = true; fim();
      ev.data.ok ? resolve(ev.data.payload) : reject(new Error(ev.data.error || "erro ao criar a planilha"));
    }
    const timer = setTimeout(()=>{ if(feito) return; feito = true; fim(); reject(new Error("tempo esgotado — confira se você está logada com a conta @shopee.com")); }, timeoutMs || 90000);
    window.addEventListener("message", onMsg);
    document.body.appendChild(iframe); document.body.appendChild(form); form.submit();
  });
}
async function sdAbrirNoSheets(){
  const d = sdExpLinhas(); if(!d){ alertaRapido("Nada para exportar com esse filtro."); return; }
  const aba = window.open("", "_blank");
  if(aba){ aba.document.write('<title>Criando planilha…</title><body style="font-family:Arial,sans-serif;padding:40px;color:#555"><h3 style="color:#EE4D2D">Criando a planilha no Google Sheets…</h3>Pode levar alguns segundos. Esta aba vai abrir a planilha sozinha.</body>'); }
  const btn = document.getElementById("sd-exp-sheets"), txt = btn.textContent;
  btn.disabled = true; btn.textContent = "Criando planilha…";
  try{
    const T = sdExpTitulo();
    const dados = { titulo: T.titulo, sub: T.sub, nome: sdExpNomeArquivo("x").replace(/\.x$/,""),
                    cab: d.cab, linhas: d.linhas, total: d.total, pctCols: d.pctCols };
    const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
    const res = await postViaIframe(API_URL + sep + "tipo=exportsheets", { tipo:"exportsheets", dados: JSON.stringify(dados) }, 120000);
    if(!res || !res.url) throw new Error("o Apps Script não devolveu o link da planilha");
    if(aba && !aba.closed) aba.location.href = res.url; else window.open(res.url, "_blank");
  }catch(e){
    console.error("Exportar para o Sheets:", e);
    if(aba && !aba.closed) aba.close();
    alertaRapido("Não consegui criar a planilha (" + e.message + "). Use o botão Excel enquanto isso.");
  }finally{ btn.disabled = false; btn.textContent = txt; }
}
function alertaRapido(msg){ window.alert(msg); }
(function(){
  const x = document.getElementById("sd-exp-xlsx"), g = document.getElementById("sd-exp-sheets");
  if(x) x.addEventListener("click", sdExportarExcel);
  if(g) g.addEventListener("click", sdAbrirNoSheets);
})();

function renderSdRanking(){
  const el = document.getElementById("sd-ranking"); if(!el) return;
  const bipCols = sdBipCols();
  const COLS = SD_RANK_COLS.concat(bipCols);
  let rows = sdFiltrar(SD_ROWS).filter(r=>sdVal(r,"out")>0).map(r=>{
    const o = {
      raw:r, dop:"DOP"+r.id, nome:r.nome||"—", station:r.station, resp:r.resp, cidade:r.cidade||"",
      inb:sdVal(r,"inb"), out:sdVal(r,"out"), sd:sdVal(r,"sd"), next:sdVal(r,"next"), posCol:sdVal(r,"posCol")
    };
    bipCols.forEach(c=>{ o[c.k] = r[c.k] || ""; });
    return o;
  });
  const totPosCol = rows.reduce((s,r)=>s+r.posCol,0);
  rows.forEach(r=>{ r.pct = r.sd/r.out; r.fora = r.out-r.sd; r.impacto = totPosCol ? r.posCol/totPosCol : 0; });
  if(sdView.busca) rows = rows.filter(r=> (r.dop+" "+r.nome+" "+r.cidade+" "+r.station).toLowerCase().includes(sdView.busca));
  const st = sdView.sort;
  // a coluna de horário ordenada pode ter sumido (ex.: resposta antiga): volta pro padrão
  if(!COLS.some(c=>c.k===st.key)){ st.key = "fora"; st.dir = -1; }
  rows.sort((a,b)=>{ const va=a[st.key], vb=b[st.key];
    const c = typeof va==="number" ? va-vb : String(va||"").localeCompare(String(vb||""),"pt-BR");
    return c*st.dir || (b.fora-a.fora); });
  const tot = rows.reduce((t,r)=>{ ["inb","out","sd","next","posCol","fora"].forEach(k=>t[k]+=r[k]); return t; }, {inb:0,out:0,sd:0,next:0,posCol:0,fora:0});
  SD_RANK_EXPORT = { rows, cols: COLS, tot };   // o que os botões Excel/Sheets exportam (todas as linhas, não só as visíveis)
  const vis = sdView.showAllRank ? rows : rows.slice(0, SD_RANK_PREVIEW);
  const seta = k => st.key===k ? (st.dir<0?" ▼":" ▲") : "";
  const cel = (c,r,i)=>{
    switch(c.k){
      case "pos": return i+1;
      case "nome": return `<span title="${esc(r.nome)}">${esc(r.nome.length>26 ? r.nome.slice(0,25)+"…" : r.nome)}</span>`;
      case "pct": return `<span class="badge ${fifoBadgeClass(r.pct)}"><span class="ic"></span>${sdPct(r.pct)}</span>`;
      case "impacto": return sdPct(r.impacto);
      case "dop": case "station": case "resp": return esc(r[c.k]||"—");
      default: return c.hora ? esc(r[c.k]||"—") : sdNum(r[c.k]);
    }
  };
  el.innerHTML = `<thead><tr>${COLS.map(c=>`<th class="${c.num?"num":""}" data-k="${c.k}" ${c.tip?`title="${esc(c.tip)}"`:""} ${c.nosort?'style="cursor:default"':""}>${esc(c.l)}${seta(c.k)}</th>`).join("")}</tr></thead>
    <tbody>${vis.map((r,i)=>`<tr data-dop="${esc(r.raw.id)}">${COLS.map(c=>`<td class="${c.num?"num":""}">${cel(c,r,i)}</td>`).join("")}</tr>`).join("")
      || `<tr><td colspan="${COLS.length}"><div class="empty-state">Nenhuma agência para esse filtro.</div></td></tr>`}</tbody>
    ${rows.length?`<tfoot><tr style="font-weight:700">
      <td></td><td colspan="4">Total (${sdNum(rows.length)} agências)</td>
      <td class="num">${sdNum(tot.inb)}</td><td class="num">${sdNum(tot.out)}</td><td class="num">${sdNum(tot.sd)}</td>
      <td class="num">${sdPct(tot.out?tot.sd/tot.out:0)}</td><td class="num">${sdNum(tot.fora)}</td>
      <td class="num">${sdNum(tot.posCol)}</td><td class="num">${sdNum(tot.next)}</td><td class="num">100%</td>${bipCols.map(()=>"<td></td>").join("")}</tr></tfoot>`:""}`;
  el.querySelectorAll("th").forEach(th=>{
    const k = th.dataset.k; if(k==="pos") return;
    th.onclick = ()=>{ if(st.key===k) st.dir*=-1; else { st.key=k; st.dir = (["dop","nome","station","resp","pct"].includes(k)) ? 1 : -1; } renderSdRanking(); };
  });
  el.querySelectorAll("tbody tr[data-dop]").forEach(tr=>{
    tr.onclick = ()=>{ const d = DATA.find(x=>dopKey(x.dop)===tr.dataset.dop); if(d) openDetail(d.dop); };
  });
  const more = document.getElementById("sd-ranking-more");
  if(more){
    more.style.display = rows.length > SD_RANK_PREVIEW ? "" : "none";
    more.textContent = sdView.showAllRank ? "− Mostrar só as " + SD_RANK_PREVIEW + " primeiras" : "+ Ver todas as " + sdNum(rows.length) + " agências";
    more.onclick = ()=>{ sdView.showAllRank = !sdView.showAllRank; renderSdRanking(); };
  }
}

function renderSameDaySection(){
  if(!SD_ROWS.length || !SD_SEC_INFO) return;
  const sub = document.getElementById("sd-subtitle");
  if(sub) sub.textContent = "— " + sdPeriodoTexto() + " · " + sdEscopoTexto()
    + (SD_SEC_INFO.refDia!==SD_SEC_INFO.ultimoDia ? " · último dia disponível: " + fmtDiaBR(SD_SEC_INFO.ultimoDia) : "")
    // dia mais novo que ainda não carregou por completo na base de origem
    + ((SD_SEC_INFO.diasPendentes||[]).length ? " · " + SD_SEC_INFO.diasPendentes.map(d=>fmtDiaBR(d.dia)).join(", ")
        + " ainda não carregou na base (" + SD_SEC_INFO.diasPendentes.map(d=>sdNum(d.pacotes)).join(", ") + " pacotes)"
        + " · resultado parcial, os números podem mudar quando a base completar" : "");
  // KPIs do escopo filtrado
  const t = sdTotais(sdFiltrar(SD_ROWS));
  renderKpis("sd-kpis", [
    {label:"% Same Day", value: sdPct(t.pct), icon:"⚡", cls: t.pct<0.85?"crit":(t.pct<0.95?"warn":""), sub: sdNum(t.dops) + " DOPs com pickup"},
    {label:"Pickup", value: sdNum(t.out), icon:"⬆"},
    {label:"Pickup Same Day", value: sdNum(t.sd), icon:"✅"},
    {label:"Fora do Same Day", value: sdNum(t.out-t.sd), icon:"⏳"},
    {label:"Next day", value: sdNum(t.next), icon:"📦"},
    {label:"Recebidos pós-coleta", value: sdNum(t.posCol), icon:"📥", cls: t.posCol>0?"warn":"",
      sub: (t.inb ? (t.posCol/t.inb*100).toFixed(1).replace(".",",") + "% do inbound · " : "") + sdNum(sdFiltrar(SD_ROWS).filter(r=>sdVal(r,"posCol")>0).length) + " DOPs"},
  ]);
  // Sub-regional: sempre mostra todas (só respeita o filtro de responsável)
  const baseReg = sdFiltrar(SD_ROWS,["subreg","station"]);
  const regional = sdTotais(baseReg);
  const subregs = sdAgrupar(baseReg, "subreg").sort((a,b)=>a.label.localeCompare(b.label,"pt-BR"));
  sdBarras("sd-chart-subreg", subregs, sdView.subreg, lbl=> sdSet("subreg", sdView.subreg===lbl ? "" : lbl), regional.pct, "Regional 4");
  // Station: dentro da sub-regional escolhida, pior % primeiro
  const baseSt = sdFiltrar(SD_ROWS,["station"]);
  let stations = sdAgrupar(baseSt, "station").sort((a,b)=>a.pct-b.pct);
  const tit = document.getElementById("sd-station-title");
  if(tit) tit.textContent = "Same Day por Station" + (sdView.subreg ? " — " + sdView.subreg : "") + " (pior primeiro)";
  const totSt = stations.length;
  if(!sdView.showAllStations){
    const top = stations.slice(0, SD_STATION_PREVIEW);
    if(sdView.station && !top.some(g=>g.label===sdView.station)){ const s = stations.find(g=>g.label===sdView.station); if(s) top.push(s); }
    stations = top;
  }
  sdBarras("sd-chart-station", stations, sdView.station, lbl=> sdSet("station", sdView.station===lbl ? "" : lbl),
    sdTotais(baseSt).pct, sdView.subreg ? "Média " + sdView.subreg : "Regional 4");
  const more = document.getElementById("sd-station-more");
  if(more){
    more.style.display = totSt > SD_STATION_PREVIEW ? "" : "none";
    more.textContent = sdView.showAllStations ? "− Mostrar só as " + SD_STATION_PREVIEW + " piores" : "+ Ver todas as " + totSt + " stations";
    more.onclick = ()=>{ sdView.showAllStations = !sdView.showAllStations; renderSameDaySection(); };
  }
  sdTrend();
  renderSdRanking();
}
// ==================== ABA LEAD TIME (planilha "Daily FM - Regional 4", aba "speed bd") ====================
// Lead time = SOMA(time_total) / SOMA(orders_total), por canal (SVP / Seller).
// Dados via ?tipo=leadtime (LeadTime.gs). Carrega só quando a aba é aberta.
// A base nova vem por STATION (sem DOP, pickup e on hold): quando o LeadTime.gs
// manda nivel:"station", a aba esconde o que não existe e o ranking vira por station.
let LT = null;            // { rows, trend, periodoIni, periodoFim, diasDisponiveis... }
function ltPorStation(){ return !!(LT && LT.nivel === "station"); }
let LT_LOADED = false;
const LT_CACHE = {};
// --- Abertura rápida da aba ---
// 1) A busca padrão (últimos 7 dias) é disparada sozinha logo que o painel
//    abre, em segundo plano, igual ao Same Day — quando a pessoa clica na
//    aba, os dados normalmente já chegaram.
// 2) A última resposta fica guardada no navegador (localStorage). Na próxima
//    vez que o painel abrir, a aba mostra essa cópia NA HORA e troca pelos
//    dados novos assim que o Apps Script responder.
let LT_PENDENTE = null;   // busca padrão em andamento (evita pedir duas vezes)
let LT_SEQ = 0;           // nº do último pedido; resposta de pedido antigo não troca a tela
let LT_BUSCOU = false;    // a busca padrão já foi feita nesta sessão?
let LT_NOTA = "";         // complemento do subtítulo ("atualizando…", aviso de cópia salva)
let LT_COPIA_EM = null;   // quando a cópia guardada que está na tela foi salva (null = tela com dados novos)
const LT_LS_KEY = "ltUltimo_v3"; // v3 = base nova (speed bd); não reaproveita a cópia da base antiga
const LT_LS_MAX_MS = 3 * 24 * 60 * 60 * 1000; // cópia com mais de 3 dias não é usada
// Guarda a resposta JÁ ajustada para 7 dias de calendário (e o período pedido),
// pra que na próxima abertura a cópia mostrada na hora já seja a certa.
function ltSalvarLocal(json, pedido){
  try{ localStorage.setItem(LT_LS_KEY, JSON.stringify({ salvoEm: Date.now(), json: json, pedido: pedido || null })); }
  catch(e){ /* sem espaço ou navegador sem localStorage: só não guarda */ }
}
function ltLerLocal(){
  try{
    const p = JSON.parse(localStorage.getItem(LT_LS_KEY) || "null");
    if(p && p.json && p.json.rows && p.json.cols && (Date.now() - p.salvoEm) < LT_LS_MAX_MS) return p;
  }catch(e){}
  return null;
}
function ltQuandoTxt(ms){
  const d = new Date(ms);
  return d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"}) + " às " + d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
}
const ltView = { subreg:"__default__", station:"", canal:"", busca:"", showAll:false, showAllStations:false, sort:{ key:"tempo", dir:-1 } };
const LT_RANK_PREVIEW = 25, LT_STATION_PREVIEW = 12;
function ltFmt(v){ return (v||0).toFixed(2).replace(".",","); }
function ltLead(o){ return o.orders ? o.tempo/o.orders : 0; }
function ltFiltrar(rows, skip){
  skip = skip || [];
  return rows.filter(r=>
    (skip.includes("subreg") || !ltView.subreg || r.subreg===ltView.subreg) &&
    (skip.includes("station") || !ltView.station || r.station===ltView.station) &&
    (skip.includes("canal") || !ltView.canal || r.canal===ltView.canal));
}
function ltAgrupar(rows, campo){
  const g = {};
  rows.forEach(r=>{
    const k = campo==="_todos" ? "_todos" : (r[campo] || "—");
    const o = g[k] || (g[k] = {label:k, orders:0, tempo:0, pickup:0, onhold:0, dops:{}});
    o.orders += r.orders||0; o.tempo += r.tempo||0; o.pickup += r.pickup||0; o.onhold += r.onhold||0;
    if(r.id) o.dops[r.id] = 1;
  });
  return Object.values(g).filter(o=>o.orders>0).map(o=>Object.assign(o, {lead: ltLead(o), nDops: Object.keys(o.dops).length}));
}
function ltTotais(rows){ return ltAgrupar(rows,"_todos")[0] || {orders:0,tempo:0,pickup:0,onhold:0,lead:0,nDops:0}; }
function ltEscopoTexto(){
  const p = [];
  if(ltView.subreg) p.push(ltView.subreg);
  if(ltView.station) p.push(ltView.station);
  if(ltView.canal) p.push(ltView.canal);
  return p.length ? p.join(" · ") : "Regional 4";
}
// Períodos contam dias do CALENDÁRIO (antes "7 dias" eram os 7 últimos dias
// que tinham dado na base, e um buraco na base esticava o período sem avisar).
function ltAddDias(iso, n){ const p = iso.split("-"); return new Date(Date.UTC(+p[0], +p[1]-1, +p[2]+n)).toISOString().slice(0,10); }
// dias do período (fora domingo) que não vieram na base
function ltDiasFaltando(){
  if(!LT || !LT.periodoIni || !LT.periodoFim) return [];
  const tem = new Set(LT.diasDisponiveis || []), falta = [];
  // começa no início pedido (a base devolve o 1º dia com dado como início)
  let d = (LT_PEDIDO && LT_PEDIDO.fim===LT.periodoFim && LT_PEDIDO.ini < LT.periodoIni) ? LT_PEDIDO.ini : LT.periodoIni;
  for(let i = 0; d <= LT.periodoFim && i < 60; i++, d = ltAddDias(d, 1)){
    const dow = new Date(d + "T12:00:00Z").getUTCDay();
    if(dow !== 0 && !tem.has(d)) falta.push(d);
  }
  return falta;
}
function ltFaltandoTexto(){
  const f = ltDiasFaltando(); if(!f.length) return "";
  const lista = f.length <= 4 ? f.map(fmtDiaBR).join(", ") : fmtDiaBR(f[0]) + " a " + fmtDiaBR(f[f.length-1]) + " (" + f.length + " dias)";
  return " · ⚠ sem dados na base: " + lista;
}
let LT_PEDIDO = null; // último período pedido {ini, fim}
function ltPeriodoTexto(){
  if(!LT) return "";
  const ini = (LT_PEDIDO && LT_PEDIDO.fim===LT.periodoFim && LT_PEDIDO.ini < LT.periodoIni) ? LT_PEDIDO.ini : LT.periodoIni;
  return (ini===LT.periodoFim ? "dia " + fmtDiaBR(LT.periodoFim)
    : fmtDiaBR(ini) + " a " + fmtDiaBR(LT.periodoFim) + " (" + LT.diasNoPeriodo + (LT.diasNoPeriodo===1 ? " dia" : " dias") + " com dados)")
    + ltFaltandoTexto();
}
function ltPreset(tipo){
  const d = (LT && LT.diasDisponiveis) || []; if(!d.length) return null;
  const ult = d[d.length-1];
  if(tipo==="dia") return [ult, ult];
  if(tipo==="7d") return [ltAddDias(ult, -6), ult];
  if(tipo==="15d") return [ltAddDias(ult, -14), ult];
  if(tipo==="semana"){
    // segunda-feira da semana do último dia (semana Shopee = seg a dom)
    const dow = (new Date(ult + "T12:00:00Z").getUTCDay() + 6) % 7;
    return [ltAddDias(ult, -dow), ult];
  }
  return null;
}
function ltPresetAtual(){
  const disp = (LT && LT.diasDisponiveis) || [];
  if(LT_PEDIDO && LT_PEDIDO.fim===LT.periodoFim){
    for(const t of ["dia","semana","7d","15d"]){ const r = ltPreset(t); if(r && r[0]===LT_PEDIDO.ini && r[1]===LT_PEDIDO.fim) return t; }
  }
  for(const t of ["dia","semana","7d","15d"]){
    const r = ltPreset(t); if(!r || r[1]!==LT.periodoFim) continue;
    // a base devolve como início o 1º dia com dado dentro do período
    const ini1 = disp.filter(x=>x>=r[0] && x<=r[1])[0];
    if(r[0]===LT.periodoIni || ini1===LT.periodoIni) return t;
  }
  return "";
}
function ltAplicar(json){
  const obj = (cols, r)=>{ const o={}; cols.forEach((c,i)=>o[c]=r[i]); return o; };
  LT = Object.assign({}, json, {
    rows: (json.rows||[]).map(r=>obj(json.cols, r)),
    trend: (json.trend||[]).map(r=>obj(json.trendCols, r))
  });
  LT_CACHE[json.periodoIni + "_" + json.periodoFim] = json;
  const disp = LT.diasDisponiveis || [];
  ["lt-f-ini","lt-f-fim"].forEach(id=>{ const el = document.getElementById(id); if(el && disp.length){ el.min = disp[0]; el.max = disp[disp.length-1]; } });
  const a = document.getElementById("lt-f-ini"), b = document.getElementById("lt-f-fim");
  // mostra o início PEDIDO (ex.: 27/10 no "7 dias"), não o 1º dia com dado
  const iniTela = (LT_PEDIDO && LT_PEDIDO.fim===LT.periodoFim && LT_PEDIDO.ini < LT.periodoIni) ? LT_PEDIDO.ini : LT.periodoIni;
  if(a) a.value = iniTela || ""; if(b) b.value = LT.periodoFim || "";
  if(ltView.subreg==="__default__") ltView.subreg = LT.rows.some(r=>r.subreg==="CO") ? "CO" : "";
}
// Coloca uma resposta na tela (some a animação, mostra o conteúdo).
function ltMostrar(json, manterLista){
  const load = document.getElementById("lt-loading"), cont = document.getElementById("lt-conteudo");
  ltAplicar(json);
  LT_LOADED = true;
  if(load) load.style.display = "none";
  if(cont) cont.style.display = "";
  if(!manterLista){ ltView.showAll = false; ltView.showAllStations = false; }
  ltAtualizarFiltros();
  renderLeadTime();
}
function loadLeadTime(ini, fim, auto){
  if(ini && fim && ini > fim){ const t = ini; ini = fim; fim = t; }
  LT_PEDIDO = (ini && fim) ? { ini, fim } : null;
  const padrao = !(ini || fim);
  // busca padrão já em andamento (pré-carga): só espera por ela
  if(padrao && LT_PENDENTE) return LT_PENDENTE;
  const p = ltBuscar(ini, fim, padrao, auto);
  if(padrao){ LT_PENDENTE = p; p.then(()=>{ LT_PENDENTE = null; }); }
  return p;
}
// auto = ajuste automático para 7 dias de calendário logo após a busca padrão
async function ltBuscar(ini, fim, padrao, auto){
  const sub = document.getElementById("lt-subtitle");
  const load = document.getElementById("lt-loading");
  // período escolhido pela pessoa "vence" qualquer busca anterior ainda em andamento
  const seq = padrao ? LT_SEQ : ++LT_SEQ;
  try{
    let json = (ini && fim) ? LT_CACHE[ini + "_" + fim] : null;
    if(!json){
      if(!LT && padrao){
        // nada na tela ainda: mostra a última cópia guardada, se houver
        const copia = ltLerLocal();
        if(copia){ LT_COPIA_EM = copia.salvoEm; LT_PEDIDO = copia.pedido || null; ltMostrar(copia.json); LT_PEDIDO = null; }
      }
      if(!LT && load){ load.innerHTML = loaderHtml("Carregando lead time…"); load.style.display = ""; }
      // já tem número na tela (cópia salva ou busca padrão): só avisa no subtítulo,
      // sem apagar o período — a tela não fica parecendo travada
      if((padrao || auto) && LT){ LT_NOTA = " · atualizando…"; renderLeadTime(); }
      else if(sub) sub.textContent = "— carregando…";
      const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
      const q = (ini || fim) ? "&ini=" + encodeURIComponent(ini||fim) + "&fim=" + encodeURIComponent(fim||ini) : "";
      json = await fetchViaIframe(API_URL + sep + "tipo=leadtime" + q, 90000);
      if(!json || !json.rows || !json.cols) throw new Error("resposta sem dados — confira se o LeadTime.gs foi publicado");
      if(padrao){ LT_BUSCOU = true; ltSalvarLocal(json); }
      if(auto) ltSalvarLocal(json, LT_PEDIDO);
    }
    if(seq !== LT_SEQ){
      // a pessoa já escolheu outro período enquanto esta busca rodava:
      // guarda a resposta para depois, sem trocar o que está na tela
      LT_CACHE[json.periodoIni + "_" + json.periodoFim] = json;
      return;
    }
    // a cópia salva (já com 7 dias de calendário) está na tela e a busca padrão
    // veio com período maior: não troca a tela pelo número "errado" — pede o
    // período certo direto e só troca quando ele chegar (sem piscar)
    if(padrao && !LT_PEDIDO && LT_COPIA_EM){
      const d = json.diasDisponiveis || [];
      if(d.length){
        const ult = d[d.length-1], ini7 = ltAddDias(ult, -6);
        if(json.periodoIni && json.periodoIni < ini7){
          LT_CACHE[json.periodoIni + "_" + json.periodoFim] = json;
          loadLeadTime(ini7, ult, true);
          return;
        }
      }
    }
    const eraCopia = LT_COPIA_EM !== null;
    LT_NOTA = ""; LT_COPIA_EM = null;
    ltMostrar(json, eraCopia);
    // a busca padrão do Apps Script traz os 7 últimos dias COM dado; se a base
    // tem buraco, isso passa de 7 dias de calendário — pede o período certo
    if(padrao && !LT_PEDIDO){
      const r = ltPreset("7d");
      if(r && json.periodoIni && json.periodoIni < r[0]) loadLeadTime(r[0], r[1], true);
    }
  } catch(err){
    console.error("Lead Time:", err);
    if(seq !== LT_SEQ) return;
    // falhou só o ajuste automático de período: mantém os números da busca padrão
    if(auto && LT && !LT_COPIA_EM){ LT_NOTA = ""; renderLeadTime(); return; }
    if(LT_COPIA_EM && LT){
      // a cópia guardada continua na tela, com aviso de quando ela é
      LT_NOTA = " · ⚠ não consegui atualizar agora; dados salvos em " + ltQuandoTxt(LT_COPIA_EM);
      renderLeadTime();
      return;
    }
    if(sub) sub.textContent = "— não foi possível carregar (" + err.message + ")";
    if(load && !LT) load.innerHTML = '<div class="empty-state">Não foi possível carregar o Lead Time agora (' + esc(err.message) + ').</div>';
  }
}
function ltAtualizarFiltros(){
  if(!LT) return;
  const u = (rows,k)=>[...new Set(rows.map(r=>r[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
  const subregs = u(LT.rows,"subreg");
  if(ltView.subreg && !subregs.includes(ltView.subreg)) ltView.subreg = "";
  sdOptions("lt-f-subreg", subregs, ltView.subreg);
  const stations = u(ltFiltrar(LT.rows,["station"]),"station");
  if(ltView.station && !stations.includes(ltView.station)) ltView.station = "";
  sdOptions("lt-f-station", stations, ltView.station);
  const canais = u(LT.rows,"canal");
  if(ltView.canal && !canais.includes(ltView.canal)) ltView.canal = "";
  sdOptions("lt-f-canal", canais, ltView.canal);
  const atual = ltPresetAtual();
  document.querySelectorAll("#lt-periodo button").forEach(b=>b.classList.toggle("active", b.dataset.p===atual));
}
function ltSet(campo, valor){
  ltView[campo] = valor;
  if(campo==="subreg"){ ltView.station = ""; ltView.showAllStations = false; }
  ltView.showAll = false;
  ltAtualizarFiltros(); renderLeadTime();
}
["subreg","station","canal"].forEach(k=>{
  const el = document.getElementById("lt-f-"+k);
  if(el) el.addEventListener("change", e=> ltSet(k, e.target.value));
});
["lt-f-ini","lt-f-fim"].forEach(id=>{
  const el = document.getElementById(id);
  if(el) el.addEventListener("change", ()=>{
    const a = document.getElementById("lt-f-ini").value, b = document.getElementById("lt-f-fim").value;
    if(a || b) loadLeadTime(a || b, b || a);
  });
});
document.querySelectorAll("#lt-periodo button").forEach(b=>{
  b.addEventListener("click", ()=>{ const r = ltPreset(b.dataset.p); if(r) loadLeadTime(r[0], r[1]); });
});
(function(){
  const limpar = document.getElementById("lt-limpar");
  if(limpar) limpar.addEventListener("click", ()=>{
    ltView.subreg = ""; ltView.station = ""; ltView.canal = ""; ltView.busca = "";
    const b = document.getElementById("lt-busca"); if(b) b.value = "";
    ltAtualizarFiltros(); renderLeadTime();
  });
  const busca = document.getElementById("lt-busca");
  if(busca) busca.addEventListener("input", e=>{ ltView.busca = e.target.value.trim().toLowerCase(); ltView.showAll = false; renderLtRanking(); });
})();
function ltTipHtml(titulo, o){
  return `<div class="t">${esc(titulo)}</div>
    <div class="r">Lead time <b>${ltFmt(o.lead)}</b></div>
    <div class="r">Pedidos <b>${sdNum(o.orders)}</b></div>
    ${ltPorStation() ? "" : `<div class="r">Pickup <b>${sdNum(o.pickup)}</b></div>
    <div class="r">On hold <b>${sdNum(o.onhold)}</b></div>`}
    ${o.nDops && !ltPorStation() ? `<div class="r">DOPs <b>${sdNum(o.nDops)}</b></div>` : ""}`;
}
// Barras horizontais: comprimento = lead time (quanto maior, pior). Linha tracejada = média do conjunto.
function ltBarras(elId, grupos, selecionado, onClick, ref, refLabel, campoValor, fmt){
  const el = document.getElementById(elId); if(!el) return;
  if(!grupos.length){ el.innerHTML = '<div class="empty-state">Sem dados para esse filtro.</div>'; return; }
  const val = g => campoValor ? g[campoValor] : g.lead;
  const f = fmt || ltFmt;
  const max = Math.max(...grupos.map(val), ref||0) || 1;
  el.innerHTML = grupos.map((g,i)=>{
    const cls = g.label===selecionado ? "sel" : (selecionado ? "dim" : "");
    return `<div class="sd-bar-row ${cls}" data-i="${i}" ${onClick?"":'style="cursor:default"'}>
      <div class="sd-bar-label" title="${esc(g.rotulo||g.label)}">${esc(g.rotulo||g.label)}</div>
      <div class="sd-bar-track"><div class="sd-bar-fill" style="width:${(val(g)/max*100).toFixed(2)}%"></div>
        ${ref!=null?`<div class="sd-bar-ref" style="left:${(ref/max*100).toFixed(2)}%"></div>`:""}</div>
      <div class="sd-bar-val">${f(val(g))}</div>
    </div>`;
  }).join("");
  el.querySelectorAll(".sd-bar-row").forEach(row=>{
    const g = grupos[+row.dataset.i];
    const rodape = ref!=null ? `<div class="r" style="margin-top:4px;border-top:1px solid var(--border);padding-top:4px">${esc(refLabel||"Média")} <b>${f(ref)}</b></div>` : "";
    row.addEventListener("mousemove", ev=> sdTip(ltTipHtml(g.rotulo||g.label, g) + rodape, ev));
    row.addEventListener("mouseleave", ()=> sdTip(null));
    if(onClick) row.addEventListener("click", ()=>{ sdTip(null); onClick(g.label); });
  });
}
// Linha: lead time por dia (uma linha por canal quando há mais de um; legenda acima)
const LT_CORES = { "SVP":"var(--brand)", "Seller":"var(--text-muted)" };
function ltTrend(){
  const el = document.getElementById("lt-chart-trend"); if(!el || !LT) return;
  const linhas = ltFiltrar(LT.trend).filter(t=>t.dia>=LT.periodoIniTrend && t.dia<=LT.periodoFim);
  const dias = [...new Set(linhas.map(t=>t.dia))].sort();
  const canais = ltView.canal ? [ltView.canal] : [...new Set(linhas.map(t=>t.canal))].sort((a,b)=> a==="SVP"?-1:b==="SVP"?1:a.localeCompare(b));
  const leg = document.getElementById("lt-trend-legenda");
  if(dias.length < 2){ el.innerHTML = '<div class="empty-state">Poucos dias com dados para esse filtro.</div>'; if(leg) leg.innerHTML = ""; return; }
  const series = canais.map(c=>{
    const porDia = {};
    linhas.filter(t=>t.canal===c).forEach(t=>{ const o = porDia[t.dia] || (porDia[t.dia] = {orders:0,tempo:0,pickup:0,onhold:0}); o.orders+=t.orders; o.tempo+=t.tempo; o.pickup+=t.pickup; o.onhold+=t.onhold; });
    return { canal:c, cor: LT_CORES[c] || "var(--series-1)", pts: dias.map(d=> porDia[d] && porDia[d].orders ? Object.assign({dia:d, lead: ltLead(porDia[d])}, porDia[d]) : null) };
  }).filter(s=>s.pts.some(Boolean));
  if(leg) leg.innerHTML = series.length>1 ? series.map(s=>`<span class="lt-leg"><i style="background:${s.cor}"></i>${esc(s.canal)}</span>`).join("") : "";
  const todos = series.flatMap(s=>s.pts.filter(Boolean).map(p=>p.lead));
  const W = Math.max(320, el.clientWidth || 600), H = el.clientHeight || 220;
  const m = {l:40, r:46, t:18, b:26};
  const iw = W-m.l-m.r, ih = H-m.t-m.b;
  const hi = Math.ceil(Math.max(...todos)*1.1) || 1, lo = 0;
  const x = i => m.l + i*iw/(dias.length-1);
  const y = v => m.t + ih - (v-lo)/(hi-lo)*ih;
  const passoY = hi<=5 ? 1 : hi<=12 ? 2 : hi<=30 ? 5 : 10;
  const ticks = []; for(let v=0; v<=hi; v+=passoY) ticks.push(v);
  const passoX = Math.ceil(dias.length/8);
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Lead time por dia">
    ${ticks.map(v=>`<line x1="${m.l}" x2="${W-m.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--grid)" stroke-width="1"/><text x="${m.l-8}" y="${y(v)+4}" text-anchor="end">${v}</text>`).join("")}
    ${dias.map((d,i)=> (i%passoX===0 || i===dias.length-1) ? `<text x="${x(i)}" y="${H-6}" text-anchor="middle">${fmtDiaBR(d)}</text>` : "").join("")}
    ${series.map(s=>{
      let d = "", pen = false;
      s.pts.forEach((p,i)=>{ if(!p){ pen=false; return; } d += (pen?"L":"M")+x(i).toFixed(1)+","+y(p.lead).toFixed(1)+" "; pen=true; });
      const ult = [...s.pts].reverse().find(Boolean), iu = s.pts.lastIndexOf(ult);
      return `<path d="${d}" fill="none" stroke="${s.cor}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
        ${s.pts.map((p,i)=> p ? `<circle cx="${x(i)}" cy="${y(p.lead)}" r="4" fill="${s.cor}" stroke="var(--surface-2)" stroke-width="2"/>` : "").join("")}
        <text x="${x(iu)+8}" y="${y(ult.lead)+4}" style="fill:var(--text-primary);font-weight:700">${ltFmt(ult.lead)}</text>`;
    }).join("")}
    <line class="sd-cross" x1="0" x2="0" y1="${m.t}" y2="${m.t+ih}" stroke="var(--text-muted)" stroke-dasharray="3 3" style="display:none"/>
    <rect class="sd-hit" x="${m.l-10}" y="${m.t}" width="${iw+20}" height="${ih}" fill="transparent"/>
  </svg>`;
  const svg = el.querySelector("svg"), hit = el.querySelector(".sd-hit"), cross = el.querySelector(".sd-cross");
  hit.addEventListener("mousemove", ev=>{
    const r = svg.getBoundingClientRect();
    const px = (ev.clientX - r.left) * (W / r.width);
    const i = Math.max(0, Math.min(dias.length-1, Math.round((px-m.l)/(iw/(dias.length-1)))));
    cross.setAttribute("x1", x(i)); cross.setAttribute("x2", x(i)); cross.style.display = "";
    const [a,mm,d] = dias[i].split("-");
    sdTip(`<div class="t">${d}/${mm}/${a}</div>` + series.map(s=> s.pts[i]
      ? `<div class="r"><span><i class="lt-dot" style="background:${s.cor}"></i>${esc(s.canal)}</span><b>${ltFmt(s.pts[i].lead)}</b></div>` : "").join("")
      + (ltPorStation() ? "" : `<div class="r" style="margin-top:4px;border-top:1px solid var(--border);padding-top:4px">On hold <b>${sdNum(series.reduce((t,s)=>t+(s.pts[i]?s.pts[i].onhold:0),0))}</b></div>`), ev);
  });
  hit.addEventListener("mouseleave", ()=>{ cross.style.display = "none"; sdTip(null); });
}
const LT_RANK_COLS_DOP = [
  {k:"pos", l:"#", num:true, nosort:true},
  {k:"dop", l:"DOP"}, {k:"nome", l:"Agência"}, {k:"station", l:"Station"}, {k:"canal", l:"Canal"},
  {k:"orders", l:"Pedidos", num:true}, {k:"lead", l:"Lead time", num:true}, {k:"tempo", l:"Tempo total", num:true},
  {k:"pickup", l:"Pickup", num:true}, {k:"trips", l:"Viagens", num:true}, {k:"onhold", l:"On hold", num:true},
  {k:"just", l:"Última justificativa"}
];
// base nova (speed bd): uma linha por station × canal
const LT_RANK_COLS_ST = [
  {k:"pos", l:"#", num:true, nosort:true},
  {k:"station", l:"Station"}, {k:"subreg", l:"Sub-regional"}, {k:"canal", l:"Canal"},
  {k:"orders", l:"Pedidos", num:true}, {k:"lead", l:"Lead time", num:true}, {k:"tempo", l:"Tempo total", num:true}
];
function ltBadge(v, ref){ return v > ref*1.5 ? "critical" : v > ref ? "warning" : "good"; }
function renderLtRanking(){
  const el = document.getElementById("lt-ranking"); if(!el || !LT) return;
  const porSt = ltPorStation();
  const LT_RANK_COLS = porSt ? LT_RANK_COLS_ST : LT_RANK_COLS_DOP;
  let rows = ltFiltrar(LT.rows).filter(r=>r.orders>0).map(r=>Object.assign({}, r, { dop: porSt ? r.station : "DOP"+r.id, lead: ltLead(r) }));
  const ref = ltTotais(rows).lead;
  if(ltView.busca) rows = rows.filter(r=> (r.dop+" "+r.nome+" "+r.station+" "+(r.subreg||"")+" "+r.canal+" "+r.just).toLowerCase().includes(ltView.busca));
  const st = ltView.sort;
  rows.sort((a,b)=>{ const va=a[st.key], vb=b[st.key];
    const c = typeof va==="number" ? va-vb : String(va||"").localeCompare(String(vb||""),"pt-BR");
    return c*st.dir || (b.tempo-a.tempo); });
  const tot = ltTotais(rows);
  const vis = ltView.showAll ? rows : rows.slice(0, LT_RANK_PREVIEW);
  const seta = k => st.key===k ? (st.dir<0?" ▼":" ▲") : "";
  const corta = (t,n)=> t.length>n ? t.slice(0,n-1)+"…" : t;
  const cel = (c,r,i)=>{
    switch(c.k){
      case "pos": return i+1;
      case "nome": return `<span title="${esc(r.nome)}">${esc(corta(r.nome||"—",26))}</span>`;
      case "just": return `<span title="${esc(r.just)}">${esc(corta(r.just||"—",30))}</span>`;
      case "lead": return `<span class="badge ${ltBadge(r.lead, ref)}"><span class="ic"></span>${ltFmt(r.lead)}</span>`;
      case "dop": case "station": case "canal": case "subreg": return esc(r[c.k]||"—");
      default: return sdNum(r[c.k]);
    }
  };
  el.innerHTML = `<thead><tr>${LT_RANK_COLS.map(c=>`<th class="${c.num?"num":""}" data-k="${c.k}" ${c.nosort?'style="cursor:default"':""}>${c.l}${seta(c.k)}</th>`).join("")}</tr></thead>
    <tbody>${vis.map((r,i)=>`<tr data-dop="${esc(r.id)}">${LT_RANK_COLS.map(c=>`<td class="${c.num?"num":""}">${cel(c,r,i)}</td>`).join("")}</tr>`).join("")
      || `<tr><td colspan="${LT_RANK_COLS.length}"><div class="empty-state">${porSt ? "Nenhuma station" : "Nenhuma agência"} para esse filtro.</div></td></tr>`}</tbody>
    ${rows.length?`<tfoot><tr style="font-weight:700"><td></td><td colspan="${porSt ? 3 : 4}">Total (${sdNum(rows.length)} linhas)</td>
      <td class="num">${sdNum(tot.orders)}</td><td class="num">${ltFmt(tot.lead)}</td><td class="num">${sdNum(tot.tempo)}</td>
      ${porSt ? "" : `<td class="num">${sdNum(tot.pickup)}</td><td class="num"></td><td class="num">${sdNum(tot.onhold)}</td><td></td>`}</tr></tfoot>`:""}`;
  el.querySelectorAll("th").forEach(th=>{
    const k = th.dataset.k; if(k==="pos") return;
    th.onclick = ()=>{ if(st.key===k) st.dir*=-1; else { st.key=k; st.dir = (["dop","nome","station","subreg","canal","just"].includes(k)) ? 1 : -1; } renderLtRanking(); };
  });
  // clique na linha: por DOP abre o detalhe da agência; por station, filtra a station
  el.querySelectorAll("tbody tr[data-dop]").forEach(tr=>{
    tr.onclick = porSt
      ? ()=>{ const r = rows.find(x=>x.id===tr.dataset.dop); if(r) ltSet("station", ltView.station===r.station ? "" : r.station); }
      : ()=>{ const d = DATA.find(x=>dopKey(x.dop)===tr.dataset.dop); if(d) openDetail(d.dop); };
  });
  // títulos e busca de acordo com a base
  const card = el.closest(".card");
  const tit = card && card.querySelector(".card-title"); if(tit) tit.textContent = porSt ? "Ranking por Station" : "Ranking por Agência";
  const bx = document.getElementById("lt-busca"); if(bx) bx.placeholder = porSt ? "Buscar por station, sub-regional ou canal…" : "Buscar por DOP, agência, station ou justificativa…";
  const more = document.getElementById("lt-ranking-more");
  if(more){
    more.style.display = rows.length > LT_RANK_PREVIEW ? "" : "none";
    more.textContent = ltView.showAll ? "− Mostrar só as " + LT_RANK_PREVIEW + " primeiras" : "+ Ver todas as " + sdNum(rows.length) + " linhas";
    more.onclick = ()=>{ ltView.showAll = !ltView.showAll; renderLtRanking(); };
  }
}
function renderLeadTime(){
  if(!LT) return;
  const sub = document.getElementById("lt-subtitle");
  if(sub) sub.textContent = "— " + ltPeriodoTexto() + " · " + ltEscopoTexto() + LT_NOTA;
  // a linha de evolução mostra o período escolhido ou, no mínimo, os últimos 7 dias até o fim dele
  const ate = (LT.diasDisponiveis||[]).filter(d=>d<=LT.periodoFim);
  const ult7 = ate.slice(-7)[0] || LT.periodoIni;
  LT.periodoIniTrend = LT.periodoIni < ult7 ? LT.periodoIni : ult7;
  const escopo = ltFiltrar(LT.rows);
  const t = ltTotais(escopo);
  const porCanal = ltAgrupar(ltFiltrar(LT.rows,["canal"]), "canal");
  const lc = n => { const g = porCanal.find(x=>x.label===n); return g ? ltFmt(g.lead) : "—"; };
  const porSt = ltPorStation();
  const nSt = new Set(escopo.filter(r=>r.orders>0).map(r=>r.station)).size;
  renderKpis("lt-kpis", [
    {label:"Lead time" + (ltView.canal ? " (" + ltView.canal + ")" : ""), value: ltFmt(t.lead), icon:"⏱", sub: porSt ? sdNum(nSt) + " stations" : sdNum(t.nDops) + " DOPs"},
    {label:"Lead time SVP", value: lc("SVP"), icon:"🏪"},
    {label:"Lead time Seller", value: lc("Seller"), icon:"🛍"},
    {label:"Pedidos", value: sdNum(t.orders), icon:"🧾"},
  ].concat(porSt ? [] : [
    {label:"Pickup", value: sdNum(t.pickup), icon:"⬆"},
    {label:"On hold", value: sdNum(t.onhold), icon:"⏸", cls: t.onhold>0?"warn":""},
  ]));
  // base nova não tem on hold: esconde o card e deixa a linha de evolução na largura toda
  const cardOn = document.getElementById("lt-chart-onhold"), cardTr = document.getElementById("lt-chart-trend");
  if(cardOn && cardOn.closest(".card")) cardOn.closest(".card").style.display = porSt ? "none" : "";
  if(cardTr && cardTr.closest(".card")) cardTr.closest(".card").style.gridColumn = porSt ? "1 / -1" : "";
  const baseReg = ltFiltrar(LT.rows,["subreg","station"]);
  ltBarras("lt-chart-subreg", ltAgrupar(baseReg,"subreg").sort((a,b)=>a.label.localeCompare(b.label,"pt-BR")),
    ltView.subreg, lbl=> ltSet("subreg", ltView.subreg===lbl ? "" : lbl), ltTotais(baseReg).lead, "Regional 4");
  const baseSt = ltFiltrar(LT.rows,["station"]);
  let stations = ltAgrupar(baseSt,"station").sort((a,b)=>b.lead-a.lead);
  const tit = document.getElementById("lt-station-title");
  if(tit) tit.textContent = "Lead time por Station" + (ltView.subreg ? " — " + ltView.subreg : "") + " (pior primeiro)";
  const totSt = stations.length;
  if(!ltView.showAllStations){
    const top = stations.slice(0, LT_STATION_PREVIEW);
    if(ltView.station && !top.some(g=>g.label===ltView.station)){ const s = stations.find(g=>g.label===ltView.station); if(s) top.push(s); }
    stations = top;
  }
  ltBarras("lt-chart-station", stations, ltView.station, lbl=> ltSet("station", ltView.station===lbl ? "" : lbl),
    ltTotais(baseSt).lead, ltView.subreg ? "Média " + ltView.subreg : "Regional 4");
  const more = document.getElementById("lt-station-more");
  if(more){
    more.style.display = totSt > LT_STATION_PREVIEW ? "" : "none";
    more.textContent = ltView.showAllStations ? "− Mostrar só as " + LT_STATION_PREVIEW + " piores" : "+ Ver todas as " + totSt + " stations";
    more.onclick = ()=>{ ltView.showAllStations = !ltView.showAllStations; renderLeadTime(); };
  }
  // on hold por dia (mesmos dias da linha de evolução)
  const porDia = {};
  ltFiltrar(LT.trend).filter(x=>x.dia>=LT.periodoIniTrend && x.dia<=LT.periodoFim).forEach(x=>{
    const o = porDia[x.dia] || (porDia[x.dia] = {label:x.dia, rotulo: fmtDiaBR(x.dia), orders:0, tempo:0, pickup:0, onhold:0});
    o.orders+=x.orders; o.tempo+=x.tempo; o.pickup+=x.pickup; o.onhold+=x.onhold;
  });
  const diasOn = Object.values(porDia).sort((a,b)=>a.label.localeCompare(b.label)).map(o=>Object.assign(o,{lead:ltLead(o)}));
  ltBarras("lt-chart-onhold", diasOn, "", null, null, null, "onhold", sdNum);
  ltTrend();
  renderLtRanking();
}
window.addEventListener("resize", ()=>{ clearTimeout(window._ltResizeT); window._ltResizeT = setTimeout(()=>{ if(LT && document.getElementById("sec-leadtime").classList.contains("active")) ltTrend(); }, 200); });
// ==================== BARRA DE ROLAGEM HORIZONTAL TAMBÉM EM CIMA ====================
// Tabelas largas (ex.: Ranking por Agência) só tinham a barra de arrastar
// embaixo — com muitas linhas era preciso rolar a página até o fim pra mover
// pro lado. Aqui cada .table-wrap ganha uma barra "espelho" logo acima,
// sincronizada com a de baixo. Ela só aparece quando a tabela não cabe.
function addTopScroll(wrap){
  if(wrap.dataset.topScroll) return;
  wrap.dataset.topScroll = "1";
  const top = document.createElement("div");
  top.className = "top-scroll";
  const inner = document.createElement("div");
  top.appendChild(inner);
  wrap.parentNode.insertBefore(top, wrap);
  let sync = false;
  top.addEventListener("scroll", ()=>{ if(sync){ sync=false; return; } sync=true; wrap.scrollLeft = top.scrollLeft; });
  wrap.addEventListener("scroll", ()=>{ if(sync){ sync=false; return; } sync=true; top.scrollLeft = wrap.scrollLeft; });
  const update = ()=>{
    inner.style.width = wrap.scrollWidth + "px";
    top.style.display = wrap.scrollWidth > wrap.clientWidth + 1 ? "block" : "none";
    top.scrollLeft = wrap.scrollLeft;
  };
  update();
  new MutationObserver(()=> requestAnimationFrame(update)).observe(wrap, {childList:true, subtree:true});
  if(window.ResizeObserver) new ResizeObserver(()=> update()).observe(wrap);
  // seções escondidas têm largura 0 — recalcula quando a aba é aberta
  document.querySelectorAll(".nav-item").forEach(n=> n.addEventListener("click", ()=> setTimeout(update, 0)));
}
document.querySelectorAll(".table-wrap").forEach(addTopScroll);
// ==================== CELULAR: menu gaveta + app instalável (PWA) ====================
(function(){
  const abrir = ()=> document.body.classList.add("menu-aberto");
  const fechar = ()=> document.body.classList.remove("menu-aberto");
  const btn = document.getElementById("mobile-menu-btn");
  const fundo = document.getElementById("sidebar-backdrop");
  if(btn) btn.addEventListener("click", ()=> document.body.classList.contains("menu-aberto") ? fechar() : abrir());
  if(fundo) fundo.addEventListener("click", fechar);
  const titulo = document.getElementById("mobile-section-name");
  document.querySelectorAll(".nav-item").forEach(n=> n.addEventListener("click", ()=>{
    fechar();
    if(titulo) titulo.textContent = (n.childNodes[1] && n.childNodes[1].textContent || n.textContent).trim();
    window.scrollTo({top:0});
  }));
  const fbtn = document.getElementById("mobile-filter-btn");
  if(fbtn) fbtn.addEventListener("click", ()=> document.body.classList.toggle("filtros-abertos"));
  // mostra no botão quantos filtros gerais estão ativos
  const contar = ()=>{
    const n = FILTROS_TOPO.filter(k=> filters[k].length).length + (filters.dop.length ? 1 : 0);
    const c = document.getElementById("mobile-filter-count"); if(c) c.textContent = n ? String(n) : "";
  };
  document.addEventListener("filtros-mudaram", contar);
  const ref = document.getElementById("mobile-refresh-btn");
  if(ref) ref.addEventListener("click", ()=>{ const r = document.getElementById("refresh-btn"); if(r) r.click(); });
  if("serviceWorker" in navigator){
    window.addEventListener("load", ()=> navigator.serviceWorker.register("sw.js").catch(e=>console.warn("SW:", e)));
  }
})();
// theme
// ==================== ABA CRM (planilha da CRM, estilo Excel) ====================
// Mostra a planilha da CRM inteira, com todas as colunas, como uma tabela de
// Excel: cada coluna tem ordenação e filtro por valores (botão ▾ no título),
// e há uma busca que procura em todas as colunas. Dados via ?tipo=crm
// (CrmAba.gs). Carrega só quando a aba é aberta. Tem fonte própria: os filtros
// do topo do painel (Responsável, Sub-Regional...) não valem aqui.
let CRM = null;            // { cols:[nome], rows:[[texto,...]], tipos:[...], atualizadoEm, aba }
// ==================== ALOCAÇÕES & ROTAS EXTRAS ====================
// Base de rotas FM da Regional 4 (?tipo=alocacoes, Alocacoes.gs). Uma linha
// por rota/dia, duplicidades já removidas no Apps Script. Filtros próprios
// (período, sub-regional, station, tipo de rota), como Same Day e Lead Time.
let AL_LOADED = false;
let AL_ROWS = [];        // [{data, sub, station, rota, tipo, plano, vPlan, vReal, aderencia, saida, status, alocada, transp}]
let AL_DIAS = [];
const AL_F = { ini:"", fim:"", sub:"", station:"", tipo:"", det:"naoaloc", busca:"" };
const AL_EXP = { station:false, det:false };
const AL_TIPO_ROTULO = { ROTA_PLAN:"Planejada", ROTA_APOIO:"Apoio", ROTA_EXTRA:"Extra", ROTA_PS:"PS" };
const alTipo = t => AL_TIPO_ROTULO[t] || t || "—";
const alPct = (a,b) => b ? (a/b*100).toFixed(1).replace(".",",")+"%" : "—";
const alNaoReal = r => r.saida==="Não realizada" || r.saida==="Desativada";
let AL_PROMESSA = null;  // busca em andamento (pra não disparar duas ao mesmo tempo)
// silencioso = carga em segundo plano (ao abrir o painel / a cada 30 min):
// não mostra a animação nem mexe na tela se a aba não estiver aberta.
function loadAlocacoes(silencioso){
  const box = document.getElementById("al-loading");
  const abaAberta = document.getElementById("sec-alocacoes").classList.contains("active");
  if(!silencioso && !AL_LOADED){
    box.innerHTML = loaderHtml("Carregando alocações…");
    document.getElementById("al-conteudo").style.display = "none";
  }
  if(AL_PROMESSA) return AL_PROMESSA;
  AL_PROMESSA = (async ()=>{
    try{
      const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
      const json = await fetchViaIframe(API_URL + sep + "tipo=alocacoes", 120000);
      if(!json || !json.cols || !Array.isArray(json.rows)) throw new Error("resposta sem dados — confira se o Alocacoes.gs e o webapp.gs novos foram publicados");
      const cols = json.cols, dic = json.dic || null;
      AL_ROWS = json.rows.map(l=>{ const o={}; cols.forEach((c,j)=>{ o[c] = (dic && dic[j] && dic[j].length) ? dic[j][l[j]] : l[j]; }); o.alocada = +o.alocada===1; return o; });
      const ultAntes = AL_DIAS[AL_DIAS.length-1];
      AL_DIAS = [...new Set(AL_ROWS.map(r=>r.data))].sort();
      // se estava vendo o "último dia" e chegou um dia novo, acompanha
      if(!AL_F.ini || (AL_F.ini===ultAntes && AL_F.fim===ultAntes)) alPreset("dia");
      AL_LOADED = true;
      box.innerHTML = "";
      document.getElementById("al-conteudo").style.display = "";
      if(document.getElementById("sec-alocacoes").classList.contains("active")) renderAlocacoes();
    } catch(err){
      console.error("Alocações:", err);
      if(!AL_LOADED && document.getElementById("sec-alocacoes").classList.contains("active")){
        box.innerHTML = '<div class="empty-state">⚠ Não foi possível carregar as alocações (' + esc(err.message) + '). <a href="#" id="al-retry">Tentar de novo</a></div>';
        const a = document.getElementById("al-retry"); if(a) a.onclick = ev=>{ ev.preventDefault(); loadAlocacoes(); };
      }
    } finally {
      AL_PROMESSA = null;
    }
  })();
  return AL_PROMESSA;
}
function alPreset(p){
  const ult = AL_DIAS[AL_DIAS.length-1] || "";
  if(p==="dia"){ AL_F.ini = ult; AL_F.fim = ult; }
  else if(p==="7d"){ const ds = AL_DIAS.slice(-7); AL_F.ini = ds[0]||ult; AL_F.fim = ult; }
  else if(p==="semana"){
    // semana seg–dom do último dia da base
    const q = ult.split("-"); const d = new Date(Date.UTC(+q[0], +q[1]-1, +q[2]));
    d.setUTCDate(d.getUTCDate() - ((d.getUTCDay()+6)%7));
    AL_F.ini = d.toISOString().slice(0,10); AL_F.fim = ult;
  }
  else { AL_F.ini = AL_DIAS[0]||""; AL_F.fim = ult; }
}
function alPresetAtual(){
  const ult = AL_DIAS[AL_DIAS.length-1];
  for(const p of ["dia","semana","7d","tudo"]){
    const salvo = {ini:AL_F.ini, fim:AL_F.fim}; alPreset(p);
    const igual = AL_F.ini===salvo.ini && AL_F.fim===salvo.fim;
    AL_F.ini = salvo.ini; AL_F.fim = salvo.fim;
    if(igual && ult) return p;
  }
  return "";
}
function alNoPeriodo(r){ return (!AL_F.ini || r.data>=AL_F.ini) && (!AL_F.fim || r.data<=AL_F.fim); }
// filtra tudo menos a dimensão "ignorar" (pra montar as opções / os gráficos de cada dimensão)
function alFiltrar(ignorar){
  return AL_ROWS.filter(r => alNoPeriodo(r)
    && (ignorar==="sub" || !AL_F.sub || r.sub===AL_F.sub)
    && (ignorar==="station" || !AL_F.station || r.station===AL_F.station)
    && (ignorar==="tipo" || !AL_F.tipo || r.tipo===AL_F.tipo));
}
function alPreencherFiltros(){
  const opcoes = (id, valores, atual, vazio, rotulo) => {
    const el = document.getElementById(id);
    el.innerHTML = `<option value="">${vazio}</option>` + valores.map(v=>`<option value="${esc(v)}"${v===atual?" selected":""}>${esc(rotulo?rotulo(v):v)}</option>`).join("");
  };
  opcoes("al-f-sub", [...new Set(AL_ROWS.map(r=>r.sub).filter(Boolean))].sort(), AL_F.sub, "Todas");
  opcoes("al-f-station", [...new Set(alFiltrar("station").map(r=>r.station).filter(Boolean))].sort(), AL_F.station, "Todas");
  opcoes("al-f-tipo", [...new Set(AL_ROWS.map(r=>r.tipo).filter(Boolean))].sort(), AL_F.tipo, "Todos", alTipo);
  document.getElementById("al-f-ini").value = AL_F.ini;
  document.getElementById("al-f-fim").value = AL_F.fim;
  if(AL_DIAS.length){
    ["al-f-ini","al-f-fim"].forEach(id=>{ const el=document.getElementById(id); el.min = AL_DIAS[0]; el.max = AL_DIAS[AL_DIAS.length-1]; });
  }
  const pa = alPresetAtual();
  document.querySelectorAll("#al-periodo button").forEach(b=>b.classList.toggle("active", b.dataset.p===pa));
}
function alResumo(lista){
  const o = { total:lista.length, aloc:0, naoAloc:0, extra:0, apoio:0, plan:0, seg:0, naoReal:0, exp:0, comPerfil:0, ader:0, inf:0, sup:0 };
  lista.forEach(r=>{
    if(r.alocada) o.aloc++; else o.naoAloc++;
    if(r.tipo==="ROTA_EXTRA") o.extra++;
    else if(r.tipo==="ROTA_APOIO") o.apoio++;
    else o.plan++;
    if(r.saida==="Segunda saida") o.seg++;
    if(alNaoReal(r)) o.naoReal++;
    if(r.status==="Expirada") o.exp++;
    if(r.aderencia){ o.comPerfil++; if(r.aderencia==="Aderente") o.ader++; else if(r.aderencia==="Inferior") o.inf++; else if(r.aderencia==="Superior") o.sup++; }
  });
  return o;
}
function alBarras(elId, grupos, selecionado, onClick, ref){
  const el = document.getElementById(elId); if(!el) return;
  if(!grupos.length){ el.innerHTML = '<div class="empty-state">Sem dados para esse filtro.</div>'; return; }
  el.innerHTML = grupos.map((g,i)=>{
    const cls = g.label===selecionado ? "sel" : (selecionado ? "dim" : "");
    const tip = `${g.label}: ${g.aloc.toLocaleString("pt-BR")} de ${g.total.toLocaleString("pt-BR")} rotas alocadas · ${g.naoAloc} não alocadas · ${g.extra} extras · ${g.apoio} apoio`;
    return `<div class="sd-bar-row ${cls}" data-i="${i}" title="${esc(tip)}">
      <div class="sd-bar-label">${esc(g.label)}</div>
      <div class="sd-bar-track"><div class="sd-bar-fill" style="width:${(g.pct*100).toFixed(2)}%"></div>
        ${ref!=null?`<div class="sd-bar-ref" style="left:${(ref*100).toFixed(2)}%"></div>`:""}</div>
      <div class="sd-bar-val">${alPct(g.aloc, g.total)}</div>
    </div>`;
  }).join("");
  el.querySelectorAll(".sd-bar-row").forEach(row=> row.addEventListener("click", ()=> onClick(grupos[+row.dataset.i].label)));
}
function alAgrupar(lista, chave){
  const m = {};
  lista.forEach(r=>{ const k = r[chave] || "—"; (m[k] || (m[k] = [])).push(r); });
  return Object.keys(m).map(k=>{ const o = alResumo(m[k]); o.label = k; o.pct = o.total ? o.aloc/o.total : 0; return o; });
}
function renderAlocacoes(){
  if(!AL_LOADED) return;
  alPreencherFiltros();
  const lista = alFiltrar();
  const t = alResumo(lista);
  const per = AL_F.ini===AL_F.fim ? histRotuloDia(AL_F.ini) : fmtDiaBR(AL_F.ini) + " a " + fmtDiaBR(AL_F.fim);
  document.getElementById("al-subtitle").textContent = "— " + per + (AL_F.fim===AL_DIAS[AL_DIAS.length-1] ? " (último dia pode estar em andamento)" : "");
  const n = v => (v||0).toLocaleString("pt-BR");
  renderKpis("al-kpis", [
    {label:"Rotas", value:n(t.total), icon:"🚚", sub: n(t.plan) + " planejadas/PS · " + n(t.extra+t.apoio) + " extras+apoio"},
    {label:"% Alocação", value: alPct(t.aloc, t.total), icon:"✅", cls: t.total && t.aloc/t.total < 0.97 ? "warn" : "", sub: n(t.aloc) + " alocadas"},
    {label:"Não alocadas", value:n(t.naoAloc), icon:"⛔", cls: t.naoAloc>0?"crit":""},
    {label:"Rotas extras", value:n(t.extra), icon:"➕", cls: t.extra>0?"warn":"", sub: alPct(t.extra, t.plan) + " das planejadas"},
    {label:"Rotas de apoio", value:n(t.apoio), icon:"🤝", cls: t.apoio>0?"warn":"", sub: alPct(t.apoio, t.plan) + " das planejadas"},
    {label:"Segunda saída", value:n(t.seg), icon:"🔁", sub: alPct(t.seg, t.total) + " das rotas"},
    {label:"Não realizadas / desativadas", value:n(t.naoReal), icon:"🚫", cls: t.naoReal>0?"warn":""},
    {label:"Expiradas", value:n(t.exp), icon:"⌛", cls: t.exp>0?"warn":""},
    {label:"Aderência de veículo", value: alPct(t.ader, t.comPerfil), icon:"🚐", sub: n(t.inf) + " com veículo inferior · " + n(t.sup) + " superior"},
  ]);
  // gráficos: cada um ignora o próprio filtro, pra dar pra comparar e clicar
  const subs = alAgrupar(alFiltrar("sub"), "sub").sort((a,b)=>a.label.localeCompare(b.label));
  const subRef = alResumo(alFiltrar("sub"));
  alBarras("al-chart-sub", subs, AL_F.sub, lab=>{ AL_F.sub = AL_F.sub===lab ? "" : lab; AL_F.station = ""; renderAlocacoes(); }, subRef.total ? subRef.aloc/subRef.total : null);
  const sts = alAgrupar(alFiltrar("station"), "station").sort((a,b)=>(a.pct-b.pct) || (b.total-a.total));
  const stRef = alResumo(alFiltrar("station"));
  const stVis = AL_EXP.station ? sts : sts.slice(0, 12);
  alBarras("al-chart-station", stVis, AL_F.station, lab=>{ AL_F.station = AL_F.station===lab ? "" : lab; renderAlocacoes(); }, stRef.total ? stRef.aloc/stRef.total : null);
  const stMore = document.getElementById("al-station-more");
  stMore.style.display = sts.length > 12 ? "" : "none";
  stMore.textContent = AL_EXP.station ? "− Mostrar só as 12 piores" : "+ Ver todas as " + sts.length + " stations";
  // por dia
  const dias = alAgrupar(lista, "data").sort((a,b)=>b.label.localeCompare(a.label));
  document.getElementById("al-tab-dia").innerHTML =
    "<thead><tr><th>Dia</th><th>Rotas</th><th>Alocadas</th><th>% Alocação</th><th>Não alocadas</th><th>Extras</th><th>Apoio</th><th>2ª saída</th><th>Não realizadas</th><th>Expiradas</th></tr></thead><tbody>"
    + (dias.map(d=>`<tr data-dia="${d.label}"><td>${esc(histRotuloDia(d.label))}</td><td>${n(d.total)}</td><td>${n(d.aloc)}</td><td><span class="badge ${d.pct<0.97?"warning":"good"}">${alPct(d.aloc,d.total)}</span></td><td>${d.naoAloc?`<b style="color:var(--critical)">${n(d.naoAloc)}</b>`:"0"}</td><td>${n(d.extra)}</td><td>${n(d.apoio)}</td><td>${n(d.seg)}</td><td>${n(d.naoReal)}</td><td>${n(d.exp)}</td></tr>`).join("")
      || '<tr><td colspan="10"><div class="empty-state">Sem rotas nesse filtro.</div></td></tr>') + "</tbody>";
  document.querySelectorAll("#al-tab-dia tbody tr[data-dia]").forEach(tr=> tr.onclick = ()=>{ AL_F.ini = AL_F.fim = tr.dataset.dia; renderAlocacoes(); });
  // extras/apoio por station
  const ea = alAgrupar(lista, "station").filter(s=>s.extra+s.apoio>0).sort((a,b)=>(b.extra+b.apoio)-(a.extra+a.apoio));
  const subDe = {}; lista.forEach(r=>{ subDe[r.station] = r.sub; });
  document.getElementById("al-tab-station").innerHTML =
    "<thead><tr><th>Station</th><th>Sub-regional</th><th>Rotas planejadas</th><th>Extras</th><th>Apoio</th><th>% extra + apoio</th><th>Não alocadas</th></tr></thead><tbody>"
    + (ea.map(s=>`<tr data-st="${esc(s.label)}"><td><b>${esc(s.label)}</b></td><td>${esc(subDe[s.label]||"")}</td><td>${n(s.plan)}</td><td>${n(s.extra)}</td><td>${n(s.apoio)}</td><td><span class="badge ${(s.extra+s.apoio)/(s.plan||1)>=0.1?"critical":"warning"}">${alPct(s.extra+s.apoio, s.plan)}</span></td><td>${n(s.naoAloc)}</td></tr>`).join("")
      || '<tr><td colspan="7"><div class="empty-state">Nenhuma rota extra ou de apoio nesse filtro.</div></td></tr>') + "</tbody>";
  document.querySelectorAll("#al-tab-station tbody tr[data-st]").forEach(tr=> tr.onclick = ()=>{ AL_F.station = tr.dataset.st; renderAlocacoes(); });
  renderAlDetalhe(lista);
}
function renderAlDetalhe(lista){
  const filtros = {
    naoaloc: r=>!r.alocada, extra: r=>r.tipo==="ROTA_EXTRA", apoio: r=>r.tipo==="ROTA_APOIO",
    naoreal: r=>alNaoReal(r) || r.status==="Expirada", inferior: r=>r.aderencia==="Inferior", todas: ()=>true
  };
  const q = AL_F.busca.trim().toLowerCase();
  const det = lista.filter(filtros[AL_F.det] || filtros.todas)
    .filter(r=> !q || [r.rota, r.station, r.sub, r.transp, r.vPlan, r.vReal, r.driver].join(" ").toLowerCase().includes(q))
    .sort((a,b)=> b.data.localeCompare(a.data) || a.station.localeCompare(b.station) || a.rota.localeCompare(b.rota));
  const LIM = 50;
  const vis = AL_EXP.det ? det.slice(0, 2000) : det.slice(0, LIM);
  document.getElementById("al-det-total").innerHTML = `<b>${det.length.toLocaleString("pt-BR")}</b> ${det.length===1?"rota":"rotas"}`;
  const statusCls = s => s==="Finalizadas" ? "good" : (s==="Expirada" || s==="Parcialmente feita") ? "critical" : "warning";
  document.getElementById("al-tab-det").innerHTML =
    "<thead><tr><th>Dia</th><th>Station</th><th>Rota</th><th>Tipo</th><th>Veículo (plano → real)</th><th>Aderência</th><th>Saída</th><th>Status</th><th>Alocação</th><th>Motorista</th><th>Transportadora</th></tr></thead><tbody>"
    + (vis.map(r=>`<tr><td>${fmtDiaBR(r.data)}</td><td>${esc(r.station)}</td><td style="max-width:280px;overflow:hidden;text-overflow:ellipsis" title="${esc(r.rota)}">${esc(r.rota)}</td><td>${esc(alTipo(r.tipo))}</td><td>${esc(r.vPlan||"—")} → ${esc(r.vReal||"—")}</td><td>${r.aderencia?`<span class="badge ${r.aderencia==="Aderente"?"good":r.aderencia==="Inferior"?"critical":"warning"}">${esc(r.aderencia)}</span>`:"—"}</td><td>${esc(r.saida||"—")}</td><td><span class="badge ${statusCls(r.status)}">${esc(r.status||"—")}</span></td><td>${r.alocada?"Alocada":'<b style="color:var(--critical)">Não alocada</b>'}</td><td>${esc(r.driver||"—")}</td><td>${esc(r.transp||"—")}</td></tr>`).join("")
      || '<tr><td colspan="11"><div class="empty-state">Nenhuma rota nesse recorte.</div></td></tr>') + "</tbody>";
  const more = document.getElementById("al-det-more");
  more.style.display = det.length > LIM ? "" : "none";
  more.textContent = AL_EXP.det ? "− Mostrar só as " + LIM + " primeiras" : "+ Ver todas as " + det.length.toLocaleString("pt-BR") + " rotas" + (det.length>2000 ? " (até 2.000)" : "");
}
(function(){
  const recarregar = ()=> renderAlocacoes();
  document.querySelectorAll("#al-periodo button").forEach(b=> b.addEventListener("click", ()=>{ alPreset(b.dataset.p); recarregar(); }));
  document.getElementById("al-f-ini").addEventListener("change", e=>{ AL_F.ini = e.target.value; if(AL_F.fim && AL_F.ini > AL_F.fim) AL_F.fim = AL_F.ini; recarregar(); });
  document.getElementById("al-f-fim").addEventListener("change", e=>{ AL_F.fim = e.target.value; if(AL_F.ini && AL_F.fim < AL_F.ini) AL_F.ini = AL_F.fim; recarregar(); });
  document.getElementById("al-f-sub").addEventListener("change", e=>{ AL_F.sub = e.target.value; AL_F.station = ""; recarregar(); });
  document.getElementById("al-f-station").addEventListener("change", e=>{ AL_F.station = e.target.value; recarregar(); });
  document.getElementById("al-f-tipo").addEventListener("change", e=>{ AL_F.tipo = e.target.value; recarregar(); });
  document.getElementById("al-limpar").addEventListener("click", ()=>{ AL_F.sub = AL_F.station = AL_F.tipo = AL_F.busca = ""; document.getElementById("al-busca").value = ""; alPreset("dia"); recarregar(); });
  document.getElementById("al-station-more").addEventListener("click", ()=>{ AL_EXP.station = !AL_EXP.station; recarregar(); });
  document.getElementById("al-det-more").addEventListener("click", ()=>{ AL_EXP.det = !AL_EXP.det; renderAlDetalhe(alFiltrar()); });
  document.querySelectorAll("#al-det-seg button").forEach(b=> b.addEventListener("click", ()=>{
    AL_F.det = b.dataset.v; AL_EXP.det = false;
    document.querySelectorAll("#al-det-seg button").forEach(x=>x.classList.toggle("active", x===b));
    renderAlDetalhe(alFiltrar());
  }));
  let t; document.getElementById("al-busca").addEventListener("input", e=>{ clearTimeout(t); t = setTimeout(()=>{ AL_F.busca = e.target.value; renderAlDetalhe(alFiltrar()); }, 200); });
})();
// ==================== COLETAS AO VIVO (FM) ====================
// ?tipo=coletasaovivo (ColetasAoVivo.gs) — planilha "Tasks -Regional4", aba "PUP's".
// Lançamentos reais dos motoristas: a aba se atualiza sozinha a cada 5 min
// enquanto está aberta (o Apps Script guarda a leitura por 5 min).
let CO_ROWS = [], CO_LOADED = false, CO_PEND = null, CO_META = {};
const CO_F = { sub:"__default__", station:"", agencia:"", estado:"", seg:"hoje", busca:"" };
const CO_EXP = { station:false, driver:false, tab:false };
const CO_LIM_ST = 15, CO_LIM_DRV = 15, CO_LIM = 60;
const CO_REFRESH_MS = 5 * 60 * 1000;
// estado do PUP HOJE: se não teve start/done hoje, o "last status" é de outro dia
const CO_ESTADOS = [
  {k:"Coletando",       cor:"var(--brand)",       badge:"info"},
  {k:"Full Pickup",     cor:"var(--good)",        badge:"good"},
  {k:"Partial Pickup",  cor:"var(--warning)",     badge:"warning"},
  {k:"No Show Seller",  cor:"var(--critical)",    badge:"critical"},
  {k:"No Show 3PL",     cor:"var(--critical)",    badge:"critical"},
  {k:"Disabled",        cor:"var(--serious)",     badge:"serious"},
  {k:"Outros",          cor:"var(--text-muted)",  badge:""},
  {k:"Sem visita hoje", cor:"var(--text-muted)",  badge:""}
];
function coEstado(r){
  const h = CO_META.hoje || "";
  if(!(String(r.lastDone).startsWith(h) || String(r.lastStart).startsWith(h))) return "Sem visita hoje";
  const s = String(r.status||"").toLowerCase();
  if(/coletando/.test(s)) return "Coletando";
  if(/full/.test(s)) return "Full Pickup";
  if(/partial/.test(s)) return "Partial Pickup";
  if(/no show/.test(s) && /seller/.test(s)) return "No Show Seller";
  if(/no show/.test(s)) return "No Show 3PL";
  if(/disabled/.test(s)) return "Disabled";
  return "Outros";
}
// A coluna "agencia" da aba PUP's é a transportadora que faz a coleta
// (AVISTALOGISTICA = transportadora Avista · SPXOWNFLEET = frota própria).
// Mostra o nome do jeito que vem da planilha.
const coTransp = v => v;
const coFalha = e => /No Show|Disabled/.test(e);
const coHora = iso => iso ? iso.slice(11,16) : "";
const coDiaHora = iso => {
  if(!iso) return "—";
  return (iso.slice(0,10)===CO_META.hoje ? "" : iso.slice(8,10) + "/" + iso.slice(5,7) + " ") + iso.slice(11,16);
};
function loadColetas(silencioso){
  const box = document.getElementById("co-loading");
  if(!silencioso && !CO_LOADED){ box.innerHTML = loaderHtml("Carregando as coletas de hoje…"); document.getElementById("co-conteudo").style.display = "none"; }
  if(CO_PEND) return CO_PEND;
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  CO_PEND = fetchViaIframe(API_URL + sep + "tipo=coletasaovivo", 120000).then(json=>{
    if(json && json.erro) throw new Error(json.erro);
    if(!json || !json.cols || !Array.isArray(json.rows)) throw new Error("resposta sem dados — confira se o ColetasAoVivo.gs e a rota ?tipo=coletasaovivo do webapp.gs foram publicados");
    coAplicar(json);
    coCacheSalvar(json);
  }).catch(err=>{
    console.error("Coletas ao vivo:", err);
    if(CO_LOADED){ document.getElementById("co-subtitle").textContent = "— ⚠ não consegui atualizar agora (" + err.message + ")"; return; }
    box.innerHTML = '<div class="empty-state">⚠ Não foi possível carregar as coletas (' + esc(err.message) + '). <a href="#" id="co-retry">Tentar de novo</a></div>';
    const a = document.getElementById("co-retry"); if(a) a.onclick = ev=>{ ev.preventDefault(); loadColetas(); };
  }).finally(()=>{ CO_PEND = null; });
  return CO_PEND;
}
function coAplicar(json){
  const box = document.getElementById("co-loading");
  const num = new Set(json.num || []);
  CO_ROWS = json.rows.map(l=>{ const o = {}; json.cols.forEach((c,j)=>{ o[c] = num.has(c) ? (+l[j]||0) : json.dic[j][l[j]]; }); return o; });
  CO_META = { hoje: json.hoje || "", em: json.atualizadoEm || "", temVisita: !!json.temVisitaHoje };
  CO_ROWS.forEach(r=>{ r.estado = coEstado(r); });
  if(CO_F.sub === "__default__") CO_F.sub = CO_ROWS.some(r=>r.sub==="CO") ? "CO" : "";
  CO_LOADED = true;
  // card "Backlog Total" do Resumo Geral usa o backlog dos sellers dessa base
  try{ if(DATA && DATA.length) renderKpis("kpi-grid", kpiCardsPrimary(CURRENT_ROWS || filtered())); }catch(e){}
  box.innerHTML = "";
  document.getElementById("co-conteudo").style.display = "";
  if(document.getElementById("sec-coletas").classList.contains("active")) renderColetas();
}
// Pra abrir mais rápido: guarda a última leitura no navegador (IndexedDB) e,
// ao abrir o painel, mostra ela na hora (só se for de hoje) enquanto busca a
// nova em segundo plano. Além disso, a busca começa logo que o painel abre,
// sem esperar alguém clicar na aba.
const coCacheLer = ()=> ldIdb("readonly", st=> st.get("coletas")).catch(()=>null);
const coCacheSalvar = json => ldIdb("readwrite", st=> st.put({ salvoEm: Date.now(), json }, "coletas")).catch(()=>{});
async function coCacheCarregar(){
  const c = await coCacheLer();
  if(!c || !c.json || CO_LOADED) return;
  if(c.json.hoje && c.json.hoje !== histHoje()) return;   // leitura de outro dia não serve
  try{
    coAplicar(c.json);
    if(CO_PEND && document.getElementById("sec-coletas").classList.contains("active"))
      document.getElementById("co-subtitle").textContent += " · atualizando…";
  }catch(e){ console.warn("Coletas cache:", e); }
}
// (setTimeout: o ldIdb usa o LD_IDB, que é declarado mais abaixo no arquivo)
setTimeout(coCacheCarregar, 0);
setTimeout(()=>{
  const velho = !CO_META.em || Date.now() - new Date(CO_META.em).getTime() > CO_REFRESH_MS;
  if(!CO_PEND && (!CO_LOADED || velho)) loadColetas(true);
}, 3000);
// Card "Sellers sem coleta" do Resumo Geral — DIA ANTERIOR (D-1).
// Fonte: visitas da base do Desempenho por Loja (?tipo=desempenholoja), que
// guarda todas as visitas dos últimos 7 dias (Full Pickup, No Show, Disabled…).
// Seller = loja que não é DOP. Sem coleta = teve visita avaliada no dia, mas
// nenhuma Full ou Partial Pickup. Visitas ainda em "evaluate" não entram.
// Respeita os filtros Sub-Regional e Estação do topo.
function kpiCardSellerSemColeta(){
  const dia = ontemDe(HIST_DIA || histHoje());
  const label = "Sellers Sem Coleta (" + fmtDiaBR(dia) + ")";
  if(filters.dop.length) return {label, value:"—", icon:"🏪", sub:"não se aplica à busca por DOP"};
  if(!LD_LOADED) return {label, value:"…", icon:"🏪", sub:"carregando…"};
  if(!LD_VIS_DIAS.length || dia < LD_VIS_DIAS[0]) return {label, value:"—", icon:"🏪", sub:"dia fora das visitas guardadas (últimos 7 dias)"};
  const subs = filters.subreg || [], ests = filters.estacao || [];
  const lojas = new Map();
  LD_VIS.forEach(r=>{
    if(r.data !== dia || /^dop/i.test(String(r.loja||""))) return;
    if((subs.length && !subs.includes(r.sub)) || (ests.length && !ests.includes(r.station))) return;
    const o = lojas.get(r.loja) || {aval:false, col:false};
    if(/full|partial/i.test(r.perf)) o.col = true;
    if(/full|partial|no show|disabled/i.test(r.perf)) o.aval = true;
    lojas.set(r.loja, o);
  });
  const aval = [...lojas.values()].filter(o=>o.aval), sem = aval.filter(o=>!o.col).length;
  return {label, value: sdNum(sem), icon:"🏪", cls: sem>0?"warn":"",
    sub: "de <b>" + sdNum(aval.length) + "</b> sellers com visita",
    title:"Sellers com visita no dia anterior sem nenhuma coleta (No Show / Disabled). Base: Desempenho por Loja.",
    onClick: ()=>{ const n = document.querySelector('.nav-item[data-section="loja"]'); if(n) n.click(); }};
}
function coPassa(r, ignorar){
  return (ignorar==="sub" || !CO_F.sub || r.sub===CO_F.sub)
    && (ignorar==="station" || !CO_F.station || r.station===CO_F.station)
    && (ignorar==="agencia" || !CO_F.agencia || r.agencia===CO_F.agencia)
    && (ignorar==="estado" || !CO_F.estado || r.estado===CO_F.estado);
}
function coSoma(lista, k){ return lista.reduce((t,r)=>t+(r[k]||0),0); }
function renderColetas(){
  if(!CO_LOADED) return;
  const opcoes = (id, valores, atual, vazio) => { document.getElementById(id).innerHTML = `<option value="">${vazio}</option>` + valores.map(v=>`<option value="${esc(v)}"${v===atual?" selected":""}>${esc(v)}</option>`).join(""); };
  const u = (lista, k) => [...new Set(lista.map(r=>r[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
  opcoes("co-f-sub", u(CO_ROWS,"sub"), CO_F.sub, "Todas");
  opcoes("co-f-station", u(CO_ROWS.filter(r=>coPassa(r,"station")),"station"), CO_F.station, "Todas");
  // filtro de transportadora (coluna "agencia" da aba PUP's): mostra o nome amigável
  document.getElementById("co-f-agencia").innerHTML = `<option value="">Todas</option>`
    + u(CO_ROWS.filter(r=>coPassa(r,"agencia")),"agencia").map(v=>`<option value="${esc(v)}"${v===CO_F.agencia?" selected":""}>${esc(coTransp(v))}</option>`).join("");
  opcoes("co-f-estado", CO_ESTADOS.map(e=>e.k), CO_F.estado, "Todos");
  const em = CO_META.em ? new Date(CO_META.em) : null;
  document.getElementById("co-subtitle").textContent = "— planilha Tasks lida às " + (em ? em.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}) : "—") + " · atualiza sozinho a cada 5 min";

  const lista = CO_ROWS.filter(r=>coPassa(r));
  const comTask = lista.filter(r=>r.tasks>0);
  const visitados = lista.filter(r=>r.estado!=="Sem visita hoje");
  const coletando = lista.filter(r=>r.estado==="Coletando");
  const falhas = lista.filter(r=>coFalha(r.estado));
  const semVisita = comTask.filter(r=>r.estado==="Sem visita hoje");
  const fora = visitados.filter(r=>/fora/i.test(r.raio||""));
  const motoristas = new Set(visitados.map(r=>r.driver).filter(Boolean));
  const n = sdNum, pct = (a,b)=> b ? (a/b*100).toFixed(1).replace(".",",") + "%" : "—";
  renderKpis("co-kpis", [
    {label:"Coletado hoje (D0)", value:n(coSoma(lista,"pick0")), icon:"📦", sub: n(lista.filter(r=>r.pick0>0).length) + " PUPs com coleta"},
    {label:"PUPs visitados", value:n(visitados.length), icon:"✅", sub: "de " + n(comTask.length) + " com task hoje · " + pct(comTask.filter(r=>r.estado!=="Sem visita hoje").length, comTask.length)},
    {label:"Coletando agora", value:n(coletando.length), icon:"🚚", sub: n(motoristas.size) + " motoristas em rota hoje",
      onClick: ()=>{ coSetSeg("coletando"); }},
    {label:"Falhas hoje", value:n(falhas.length), icon:"⛔", cls: falhas.length?"crit":"",
      sub: n(falhas.filter(r=>/Seller/.test(r.estado)).length) + " No Show Seller · " + n(falhas.filter(r=>/3PL/.test(r.estado)).length) + " No Show 3PL",
      onClick: ()=>{ coSetSeg("falha"); }},
    {label:"Sem visita hoje", value:n(semVisita.length), icon:"⏳", cls: semVisita.length?"warn":"",
      sub: n(coSoma(semVisita,"backlog")) + " pacotes de backlog nesses PUPs", onClick: ()=>{ coSetSeg("semvisita"); }},
    {label:"Fora do raio", value:n(fora.length), icon:"📍", cls: fora.length?"warn":"", sub: pct(fora.length, visitados.length) + " das visitas de hoje",
      onClick: ()=>{ coSetSeg("fora"); }}
  ]);

  // status do dia
  const porEstado = CO_ESTADOS.map(e=>({label:e.k, volume: CO_ROWS.filter(r=>coPassa(r,"estado") && r.estado===e.k && (e.k!=="Sem visita hoje" || r.tasks>0)).length, cor:e.cor}))
    .filter(g=>g.volume>0);
  coBarras("co-chart-estado", porEstado, CO_F.estado, "PUPs", v=>{ CO_F.estado = CO_F.estado===v ? "" : v; CO_EXP.tab = false; renderColetas(); });

  // por station
  const st = coAgrupar(CO_ROWS.filter(r=>coPassa(r,"station") && r.pick0>0), "station");
  coBarras("co-chart-station", CO_EXP.station ? st : st.slice(0, CO_LIM_ST), CO_F.station, "pacotes",
    v=>{ CO_F.station = CO_F.station===v ? "" : v; CO_EXP.tab = false; renderColetas(); });
  const ms = document.getElementById("co-station-more");
  ms.style.display = st.length > CO_LIM_ST ? "" : "none";
  ms.textContent = CO_EXP.station ? "− Mostrar só as " + CO_LIM_ST + " maiores" : "+ Ver todas as " + st.length + " stations";

  // motoristas
  const drv = coAgrupar(visitados.filter(r=>r.driver), "driver");
  coBarras("co-chart-driver", CO_EXP.driver ? drv : drv.slice(0, CO_LIM_DRV), "", "pacotes",
    v=>{ CO_F.busca = v; document.getElementById("co-busca").value = v; coSetSeg("todas"); });
  const md = document.getElementById("co-driver-more");
  md.style.display = drv.length > CO_LIM_DRV ? "" : "none";
  md.textContent = CO_EXP.driver ? "− Mostrar só os " + CO_LIM_DRV + " primeiros" : "+ Ver todos os " + drv.length + " motoristas";

  renderColetasTabela();
}
function coAgrupar(lista, campo){
  const m = {};
  lista.forEach(r=>{ const k = r[campo] || "—"; const o = m[k] || (m[k] = {label:k, volume:0, puPs:0, falhas:0}); o.volume += r.pick0; o.puPs++; if(coFalha(r.estado)) o.falhas++; });
  return Object.values(m).sort((a,b)=>(b.volume-a.volume) || (b.puPs-a.puPs));
}
function coBarras(elId, grupos, sel, unidade, onClick){
  const el = document.getElementById(elId); if(!el) return;
  if(!grupos.length){ el.innerHTML = '<div class="empty-state">Nada nesse filtro ainda hoje.</div>'; return; }
  const max = Math.max(...grupos.map(g=>g.volume)) || 1;
  el.innerHTML = grupos.map((g,i)=>{
    const cls = sel && g.label===sel ? "sel" : (sel ? "dim" : "");
    return `<div class="sd-bar-row ${cls}" data-i="${i}">
      <div class="sd-bar-label" title="${esc(g.label)}">${esc(g.label)}</div>
      <div class="sd-bar-track"><div class="sd-bar-fill" style="width:${(g.volume/max*100).toFixed(2)}%${g.cor?";background:"+g.cor:""}"></div></div>
      <div class="sd-bar-val">${sdNum(g.volume)}</div>
    </div>`;
  }).join("");
  el.querySelectorAll(".sd-bar-row").forEach(row=>{
    const g = grupos[+row.dataset.i];
    row.addEventListener("mousemove", ev=> sdTip(`<div class="t">${esc(g.label)}</div><div class="r">${unidade==="PUPs" ? "PUPs" : "Pacotes coletados"} <b>${sdNum(g.volume)}</b></div>`
      + (g.puPs ? `<div class="r">PUPs visitados <b>${sdNum(g.puPs)}</b></div>` : "") + (g.falhas ? `<div class="r">Falhas <b>${sdNum(g.falhas)}</b></div>` : ""), ev));
    row.addEventListener("mouseleave", ()=> sdTip(null));
    if(onClick) row.addEventListener("click", ()=>{ sdTip(null); onClick(g.label); });
  });
}
function coSetSeg(v){
  CO_F.seg = v; CO_EXP.tab = false;
  document.querySelectorAll("#co-seg button").forEach(b=>b.classList.toggle("active", b.dataset.v===v));
  renderColetasTabela();
  const t = document.getElementById("co-tab"); if(t && t.scrollIntoView) t.scrollIntoView({behavior:"smooth", block:"center"});
}
function renderColetasTabela(){
  const q = CO_F.busca.trim().toLowerCase();
  const segs = {
    hoje: r=>r.tasks>0 || r.estado!=="Sem visita hoje", coletando: r=>r.estado==="Coletando",
    falha: r=>coFalha(r.estado), semvisita: r=>r.tasks>0 && r.estado==="Sem visita hoje",
    fora: r=>r.estado!=="Sem visita hoje" && /fora/i.test(r.raio||""), todas: ()=>true
  };
  let pups = CO_ROWS.filter(r=>coPassa(r) && segs[CO_F.seg](r));
  if(q) pups = pups.filter(r=>[r.pup, r.id, r.nome, r.station, r.driver, r.rota, r.just, r.agencia, r.cluster].join(" ").toLowerCase().includes(q));
  // mais recente primeiro (o que acabou de acontecer no topo); sem visita: maior backlog primeiro
  pups.sort((a,b)=> (String(b.lastDone > b.lastStart ? b.lastDone : b.lastStart)).localeCompare(String(a.lastDone > a.lastStart ? a.lastDone : a.lastStart)) || (b.backlog-a.backlog));
  if(CO_F.seg==="semvisita") pups.sort((a,b)=>(b.backlog-a.backlog) || (b.tasks-a.tasks));
  document.getElementById("co-tab-total").innerHTML = `<b>${pups.length.toLocaleString("pt-BR")}</b> PUPs · <b>${sdNum(coSoma(pups,"pick0"))}</b> pacotes coletados`;
  const vis = CO_EXP.tab ? pups.slice(0, 3000) : pups.slice(0, CO_LIM);
  const badgeDe = e => (CO_ESTADOS.find(x=>x.k===e) || {}).badge || "";
  const cel = v => v ? sdNum(v) : '<span style="opacity:.35">0</span>';
  document.getElementById("co-tab").innerHTML =
    "<thead><tr><th>PUP</th><th>Loja</th><th>Station</th><th>Sub</th><th>Status hoje</th><th>Coletado D0</th><th>Backlog</th><th>Início</th><th>Último done</th><th>Raio</th><th>Justificativa</th><th>Motorista</th><th>Transportadora</th><th>Rota</th><th>Tasks D0</th><th>Freq. visita</th></tr></thead><tbody>"
    + (vis.map(r=>{
      const fora = /fora/i.test(r.raio||"") && r.estado!=="Sem visita hoje";
      const b = badgeDe(r.estado);
      return `<tr><td><b>${esc(r.pup)}</b></td><td style="max-width:200px;overflow:hidden;text-overflow:ellipsis" title="${esc(r.nome)}">${esc(r.nome)}</td><td>${esc(r.station)}</td><td>${esc(r.sub)}</td>`
        + `<td>${b ? `<span class="badge ${b}"><span class="ic"></span>${esc(r.estado)}</span>` : `<span style="color:var(--text-muted)">${esc(r.estado)}</span>`}</td>`
        + `<td><b>${cel(r.pick0)}</b></td><td>${cel(r.backlog)}</td><td>${coDiaHora(r.lastStart)}</td><td>${coDiaHora(r.lastDone)}</td>`
        + `<td${fora?' style="color:var(--critical);font-weight:600"':""}>${esc(r.estado==="Sem visita hoje" ? "—" : (r.raio||"—"))}</td>`
        + `<td style="max-width:200px;overflow:hidden;text-overflow:ellipsis" title="${esc(r.just)}">${esc(r.just||"—")}</td>`
        + `<td style="max-width:180px;overflow:hidden;text-overflow:ellipsis" title="${esc(r.driver)}">${esc(r.driver||"—")}</td><td>${esc(r.agencia ? coTransp(r.agencia) : "—")}</td>`
        + `<td style="max-width:180px;overflow:hidden;text-overflow:ellipsis" title="${esc(r.rota)}">${esc(r.rota||"—")}</td><td>${cel(r.tasks)}</td><td>${r.freq ? r.freq.toFixed(0) + "%" : "—"}</td></tr>`;
    }).join("") || '<tr><td colspan="16"><div class="empty-state">Nenhum PUP nesse recorte.</div></td></tr>') + "</tbody>";
  const more = document.getElementById("co-more");
  more.style.display = pups.length > CO_LIM ? "" : "none";
  more.textContent = CO_EXP.tab ? "− Mostrar só os " + CO_LIM + " primeiros" : "+ Ver todos os " + pups.length.toLocaleString("pt-BR") + " PUPs" + (pups.length>3000 ? " (até 3.000)" : "");
}
(function(){
  const $ = id => document.getElementById(id);
  if(!$("co-f-sub")) return;
  const re = ()=>{ CO_EXP.tab = false; renderColetas(); };
  $("co-f-sub").addEventListener("change", e=>{ CO_F.sub = e.target.value; CO_F.station = ""; re(); });
  $("co-f-station").addEventListener("change", e=>{ CO_F.station = e.target.value; re(); });
  $("co-f-agencia").addEventListener("change", e=>{ CO_F.agencia = e.target.value; re(); });
  $("co-f-estado").addEventListener("change", e=>{ CO_F.estado = e.target.value; re(); });
  $("co-limpar").addEventListener("click", ()=>{ Object.assign(CO_F, {sub:"", station:"", agencia:"", estado:"", busca:""}); $("co-busca").value = ""; coSetSeg("hoje"); renderColetas(); });
  $("co-refresh").addEventListener("click", ()=>{ $("co-subtitle").textContent = "— atualizando…"; loadColetas(true); });
  $("co-station-more").addEventListener("click", ()=>{ CO_EXP.station = !CO_EXP.station; renderColetas(); });
  $("co-driver-more").addEventListener("click", ()=>{ CO_EXP.driver = !CO_EXP.driver; renderColetas(); });
  $("co-more").addEventListener("click", ()=>{ CO_EXP.tab = !CO_EXP.tab; renderColetasTabela(); });
  document.querySelectorAll("#co-seg button").forEach(b=> b.addEventListener("click", ()=> coSetSeg(b.dataset.v)));
  let t; $("co-busca").addEventListener("input", e=>{ clearTimeout(t); t = setTimeout(()=>{ CO_F.busca = e.target.value; CO_EXP.tab = false; renderColetasTabela(); }, 200); });
  // atualiza sozinho a cada 5 min, mas só quando a aba está aberta e a página visível
  setInterval(()=>{
    if(document.hidden || !document.getElementById("sec-coletas").classList.contains("active")) return;
    loadColetas(true);
  }, CO_REFRESH_MS);
})();
// ==================== PROGRAMA DE EXCELÊNCIA (grupo SVP) ====================
// ?tipo=excelencia (Excelencia.gs) — aba "Report oficial | Vigente" da planilha
// "Report | Programa de Excelência das Agência Oficial 2026".
// Medalha, nota, pontos por indicador, pênaltis, critérios de entrada e o que
// falta para a próxima medalha. Station e sub-regional vêm da BASE_TRATADA (DOP).
let EXC = null, EXC_PEND = null, EXC_SEL = "", EXC_TODAS = false;
const EXC_F = { per:"", reg:"__default__", sub:"", dop:"", analista:"", med:"" };
const EXC_IND_INFO = [
  {k:"rr",   nome:"Participação em RR", curto:"RR",   max:10, faixas:[0,10]},
  {k:"lt",   nome:"Lead time",          curto:"LT",   max:20, faixas:[0,8,10,12,20]},
  {k:"sd",   nome:"Same Day",           curto:"SD",   max:16, faixas:[0,10,12,16]},
  {k:"sem",  nome:"Horário semana",     curto:"Sem",  max:16, faixas:[0,5,6,8,10,16]},
  {k:"sab",  nome:"Horário sábado",     curto:"Sáb",  max:16, faixas:[0,5,8,10,12,16]},
  {k:"otp",  nome:"OTP",                curto:"OTP",  max:12, faixas:[0,6,7,8,9,12]},
  {k:"fifo", nome:"FIFO",               curto:"FIFO", max:10, faixas:[0,3,5,7,10]},
  {k:"bags", nome:"Bônus Bags in PUDO", curto:"Bags", max:5,  faixas:[0,5]}
];
const EXC_MED = [
  {k:"platina", nome:"Platina", min:90, fixo:500, pct:4, cor:"#5f7594", cls:"pl"},
  {k:"ouro",    nome:"Ouro",    min:80, fixo:300, pct:3, cor:"#c9a227", cls:"ou"},
  {k:"prata",   nome:"Prata",   min:70, fixo:200, pct:2, cor:"#9aa0a8", cls:"pr"},
  {k:"bronze",  nome:"Bronze",  min:60, fixo:100, pct:1, cor:"#b0683d", cls:"br"},
  {k:"inota",   nome:"Inapto por nota",      cor:"#e07a7a", cls:"in"},
  {k:"icrit",   nome:"Inapto nos critérios", cor:"#d23c3c", cls:"in"}
];
const excMed = k => EXC_MED.find(m=> m.k===k) || EXC_MED[5];
// régua de um indicador para a agência: a que aparece na planilha (separada por
// quem participa do Bags in PUDO, que tem pontuação maior); senão, a do PDF
function excRegua(i, r){
  const rg = EXC && EXC.regua && EXC.regua[i.k];
  let f = rg ? (r && rg[excSim(r.v_bags) ? "sim" : "nao"] && rg[excSim(r.v_bags) ? "sim" : "nao"].length ? rg[excSim(r.v_bags) ? "sim" : "nao"] : rg.todos) : null;
  f = (f && f.length) ? [...new Set(f.concat(i.faixas))].sort((a,b)=> a-b) : i.faixas;
  return { max: Math.max(i.max, f[f.length-1]), faixas: f };
}
(function(){
  const st = document.createElement("style");
  st.textContent = `
.exc-kpis{ grid-template-columns:repeat(7,minmax(0,1fr)); }
@media (max-width:1200px){ .exc-kpis{ grid-template-columns:repeat(4,1fr); } }
@media (max-width:700px){ .exc-kpis{ grid-template-columns:repeat(2,1fr); } }
.exc-g{ grid-template-columns:1.35fr 1fr; }
@media (max-width:1100px){ .exc-g{ grid-template-columns:1fr; } }
.exc-stack{ display:flex; height:34px; border-radius:8px; overflow:hidden; margin-bottom:14px; }
.exc-stack div{ display:flex; align-items:center; justify-content:center; color:#fff; font-size:12px; font-weight:600; cursor:pointer; min-width:0; }
.exc-leg{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; }
@media (max-width:700px){ .exc-leg{ grid-template-columns:repeat(2,1fr); } }
.exc-lg{ display:flex; align-items:center; gap:10px; padding:10px 12px; border:1px solid var(--grid); border-radius:10px; cursor:pointer; }
.exc-lg.sel{ border-color:var(--brand); background:var(--brand-bg); }
.exc-lg b{ display:block; font-size:16px; font-variant-numeric:tabular-nums; }
.exc-lg span{ font-size:11.5px; color:var(--text-muted); }
.exc-md{ width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:17px; flex-shrink:0; }
.exc-bdg{ display:inline-flex; align-items:center; gap:5px; font-size:11.5px; font-weight:600; padding:3px 9px; border-radius:999px; white-space:nowrap; }
.exc-bdg .ti{ font-size:14px; vertical-align:0; }
.exc-pl{ background:#e6ebf2; color:#3d5170; } .exc-ou{ background:#fbf0d2; color:#8a6200; } .exc-pr{ background:#eceef0; color:#555b63; }
.exc-br{ background:#f6e2d4; color:#8a4420; } .exc-in{ background:#fcebeb; color:#a32d2d; }
.exc-mot{ display:flex; flex-direction:column; gap:9px; }
.exc-mr{ display:grid; grid-template-columns:200px 1fr 40px; gap:10px; align-items:center; font-size:12.5px; }
.exc-trk{ height:9px; background:var(--grid); border-radius:5px; overflow:hidden; }
.exc-trk div{ height:9px; border-radius:5px; background:var(--critical); }
.exc-mr b{ text-align:right; font-variant-numeric:tabular-nums; }
.exc-nota{ display:flex; align-items:center; gap:8px; }
.exc-nb{ width:70px; height:6px; border-radius:3px; background:var(--grid); }
.exc-nb div{ height:6px; border-radius:3px; }
.exc-mini{ display:flex; gap:3px; }
.exc-mini span{ width:28px; text-align:center; font-size:11px; padding:2px 0; border-radius:4px; font-variant-numeric:tabular-nums; }
.exc-ok{ background:var(--good-bg); color:var(--success-text); } .exc-mid{ background:var(--warning-bg); color:#854f0b; } .exc-bad{ background:var(--critical-bg); color:var(--critical); }
.exc-mini .exc-na{ background:var(--grid); color:var(--text-muted); }
.exc-falta{ font-size:12px; color:var(--text-secondary); white-space:normal; min-width:220px; }
.exc-falta b{ color:#c2401f; }
#exc-tab td{ white-space:nowrap; }
#exc-tab td.exc-falta{ white-space:normal; min-width:200px; max-width:280px; }
#exc-tab th{ font-size:11px; }
#exc-tab tr.sel td{ background:var(--brand-bg); }
.exc-det{ display:grid; grid-template-columns:1.2fr 1fr; gap:24px; }
@media (max-width:900px){ .exc-det{ grid-template-columns:1fr; } }
.exc-br2{ display:grid; grid-template-columns:170px 1fr 54px; gap:10px; align-items:center; margin-bottom:9px; font-size:12.5px; }
.exc-br2 .exc-trk div{ background:var(--brand); }
.exc-br2 b{ text-align:right; font-variant-numeric:tabular-nums; }
.exc-chk{ display:flex; flex-direction:column; gap:7px; font-size:12.5px; }
.exc-chk div{ display:flex; gap:8px; align-items:center; }
.exc-prox{ background:var(--brand-bg); border:1px solid rgba(238,77,45,.25); border-radius:10px; padding:12px 14px; font-size:12.5px; margin-top:12px; line-height:1.5; }
.exc-prox b{ color:#c2401f; }
.exc-hist{ display:flex; gap:8px; flex-wrap:wrap; margin-top:12px; font-size:12px; color:var(--text-muted); align-items:center; }
`;
  document.head.appendChild(st);
})();

const EXC_PEN = [
  {k:"penFifo", nome:"FIFO (violações)"}, {k:"penLost", nome:"Lost / perda"}, {k:"penNss", nome:"No show semanal"},
  {k:"penNsb", nome:"No show sábado"}, {k:"penIns", nome:"Inbound pós-fechamento"}
];
const excReais = v => "R$ " + (+v||0).toLocaleString("pt-BR", {minimumFractionDigits:2, maximumFractionDigits:2});
const excSim = v => /^s(im)?$/i.test(String(v||"").trim());
const excNao = v => /^n(ao|ão)?$/i.test(String(v||"").trim());
function excMotivos(r){
  // a planilha já escreve o motivo ("3. Não enviou NF ao sistema"); usa ele quando houver
  const t = String(r.motivo||"").trim();
  if(t && !/:\s*ok\s*$/i.test(t) && !/^ok$/i.test(t)){
    const s = t.replace(/^\d+\s*[.)-]\s*/, "").replace(/^dop\s+/i, "");
    return [s.charAt(0).toUpperCase() + s.slice(1)];
  }
  const m = [];
  if(excSim(r.improd)) m.push("Improdutiva no período");
  if(excNao(r.nf)) m.push("Não emitiu / validou NF no SVP");
  if(excSim(r.inativo)) m.push("Inativa em parte do mês");
  if(excSim(r.fraude)) m.push("Advertência de fraude (60 dias)");
  if(excSim(r.notif)) m.push("Notificação (30 dias)");
  if(!m.length && excNao(r.crit)) m.push("Não atendeu os critérios de entrada");
  return m;
}
// nota: a da planilha; se não tiver, soma dos pontos − pênaltis
function excNota(r){
  if(r.nota !== "" && r.nota != null) return +r.nota;
  const ps = EXC_IND_INFO.map(i=> r["p_"+i.k]).filter(x=> x !== "" && x != null);
  if(!ps.length) return null;
  return ps.reduce((a,b)=> a + +b, 0) - (+r.pen || 0);
}
function excClasse(r){
  const t = String(r.medalha||"").toLowerCase();
  for(const k of ["platina","ouro","prata","bronze"]) if(t.indexOf(k) >= 0) return k;
  const mot = excMotivos(r);
  if(/inapt/.test(t)) return (mot.length || /crit/.test(t)) ? "icrit" : "inota";
  if(mot.length || excNao(r.crit)) return "icrit";
  const n = excNota(r);
  if(n == null) return "icrit";
  const m = EXC_MED.find(x=> x.min != null && n >= x.min);
  return m ? m.k : "inota";
}
// valor medido de cada indicador, com unidade
function excFmtInd(k, v){
  if(v === "" || v == null) return "";
  const n = Number(String(v).replace(",", "."));
  if(!isFinite(n) || String(v).trim() === "") return String(v);
  if(k === "lt") return String(Math.round(n*10)/10).replace(".", ",") + "h";
  if(k === "sd" || k === "fifo") return (n <= 1.5 ? n*100 : n).toFixed(1).replace(".", ",").replace(",0", "") + "%";
  if(k === "otp") return Math.round(n) + (Math.round(n) === 1 ? " falha" : " falhas");
  return String(v);
}
const excFmtV = v => { const n = Number(v); return v === "" || v == null ? "" : (isFinite(n) && String(v).trim() !== "" ? (Math.abs(n) <= 1 && n !== 0 && !Number.isInteger(n) ? (n*100).toFixed(1).replace(".",",") + "%" : String(Math.round(n*100)/100).replace(".",",")) : String(v)); };
// o que falta para a próxima medalha (indicador com o ganho mais curto que resolve)
function excFalta(r, cls){
  if(cls === "icrit") return { txt: excMotivos(r).join(" · ") || "Não atendeu os critérios de entrada", pts:null, alvo:null, ganhos:[] };
  if(cls === "platina") return { txt: "Na medalha máxima", pts:0, alvo:null, ganhos:[] };
  const n = excNota(r) || 0;
  const ordem = ["bronze","prata","ouro","platina"];
  const alvo = cls === "inota" ? excMed("bronze") : excMed(ordem[ordem.indexOf(cls)+1]);
  const falta = Math.max(1, Math.ceil(alvo.min - n));
  const ganhos = EXC_IND_INFO.filter(i=> i.k !== "bags").map(i=>{
    const p = r["p_"+i.k], rg = excRegua(i, r);
    if(p === "" || p == null || +p >= rg.max) return null;
    const prox = rg.faixas.find(f=> f > +p);
    return prox == null ? null : { i, ganho: prox - (+p), ate: rg.max - (+p), v: r["v_"+i.k] };
  }).filter(Boolean).sort((a,b)=> a.ganho - b.ganho);
  const resolve = ganhos.find(g=> g.ganho >= falta) || ganhos.slice().sort((a,b)=> b.ganho - a.ganho)[0];
  const dica = resolve ? ` · ${resolve.i.nome}${resolve.v !== "" && resolve.v != null ? " " + excFmtInd(resolve.i.k, resolve.v) : ""} (+${resolve.ganho})` : "";
  return { txt: `Faltam <b>${falta} pts</b> p/ ${alvo.nome}${dica}`, pts:falta, alvo, ganhos };
}

function excAplicar(json){
  const num = new Set(json.num || []);
  const rows = json.rows.map(l=>{ const o = {}; json.cols.forEach((c,j)=>{ o[c] = num.has(c) ? (l[j] === "" ? "" : +l[j]) : json.dic[j][l[j]]; }); return o; });
  EXC = { rows, periodos: json.periodos || [], em: json.atualizadoEm || "", mapa: json.mapa || {}, regua: json.regua || {} };
  if(!EXC_F.per || EXC.periodos.indexOf(EXC_F.per) < 0) EXC_F.per = EXC.periodos[EXC.periodos.length-1] || "";
  if(EXC_F.reg === "__default__"){
    const regs = [...new Set(rows.map(r=> r.reg).filter(Boolean))];
    EXC_F.reg = regs.find(r=> /(^|\D)4(\D|$)/.test(r)) || "";
  }
  const box = document.getElementById("exc-loading"); if(box) box.innerHTML = "";
  const ct = document.getElementById("exc-conteudo"); if(ct) ct.style.display = "";
  if(document.getElementById("sec-excelencia").classList.contains("active")) renderExc();
}
function loadExc(forcar){
  const box = document.getElementById("exc-loading");
  if(!EXC){ box.innerHTML = loaderHtml("Carregando o Programa de Excelência…"); document.getElementById("exc-conteudo").style.display = "none"; }
  if(EXC_PEND) return EXC_PEND;
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  EXC_PEND = fetchViaIframe(API_URL + sep + "tipo=excelencia" + (forcar ? "&forcar=1" : ""), 180000).then(json=>{
    if(json && json.erro) throw new Error(json.erro);
    if(!json || !json.cols || !Array.isArray(json.rows)) throw new Error("resposta sem dados — confira se o Excelencia.gs e a rota ?tipo=excelencia do webapp.gs foram publicados");
    excAplicar(json);
  }).catch(err=>{
    console.error("Programa de Excelência:", err);
    if(EXC){ const s = document.getElementById("exc-subtitle"); if(s) s.textContent = "⚠ não consegui atualizar agora (" + err.message + ")"; return; }
    box.innerHTML = '<div class="empty-state">⚠ Não foi possível carregar o Programa de Excelência (' + esc(err.message) + '). <a href="#" id="exc-retry">Tentar de novo</a></div>';
    const a = document.getElementById("exc-retry"); if(a) a.onclick = ev=>{ ev.preventDefault(); loadExc(); };
  }).finally(()=>{ EXC_PEND = null; });
  return EXC_PEND;
}

function excInfoDop(){
  const m = {};
  try{ DATA.forEach(d=>{ const k = dopKey(d.dop); if(k && !m[k]) m[k] = d; }); }catch(e){}
  return m;
}
const excPerNome = p => { const m = String(p).match(/(\d{4})\D+(\d{1,2})/); if(!m) return p; const ms = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"]; return ms[+m[2]-1] + "/" + m[1]; };

function renderExc(){
  if(!EXC) return;
  const $ = id => document.getElementById(id);
  const info = excInfoDop();
  const base = EXC.rows.map(r=>{
    const d = info[dopKey(r.dop)] || {};
    const cls = excClasse(r);
    return Object.assign({}, r, { cls, notaN: excNota(r), station: d.estacao || "", sub: (d.subreg && d.subreg !== "Não informado") ? d.subreg : "" });
  });
  // filtros (opções dependem dos outros filtros)
  const u = (l, k) => [...new Set(l.map(r=> r[k]).filter(Boolean))].sort((a,b)=> String(a).localeCompare(String(b),"pt-BR"));
  const busca = EXC_F.dop.trim().toLowerCase();
  const passa = (r, ign) => r.per === EXC_F.per
    && (ign==="reg" || !EXC_F.reg || r.reg === EXC_F.reg)
    && (ign==="sub" || !EXC_F.sub || r.sub === EXC_F.sub)
    && (ign==="analista" || !EXC_F.analista || r.analista === EXC_F.analista)
    && (ign==="med" || !EXC_F.med || r.cls === EXC_F.med)
    && (!busca || String(r.dop).toLowerCase().indexOf(busca.replace(/^dop/,"")) >= 0 || String(r.nome).toLowerCase().indexOf(busca) >= 0);
  const opc = (id, vals, atual, vazio, rot) => { $(id).innerHTML = (vazio ? `<option value="">${vazio}</option>` : "") + vals.map(v=> `<option value="${esc(v)}"${v===atual?" selected":""}>${esc(rot ? rot(v) : v)}</option>`).join(""); };
  opc("exc-f-per", EXC.periodos.slice().reverse(), EXC_F.per, "", v=> excPerNome(v) + (v === EXC.periodos[EXC.periodos.length-1] ? " (atual)" : ""));
  opc("exc-f-reg", u(base.filter(r=> passa(r,"reg")), "reg"), EXC_F.reg, "Todas");
  opc("exc-f-sub", u(base.filter(r=> passa(r,"sub")), "sub"), EXC_F.sub, "Todas");
  opc("exc-f-analista", u(base.filter(r=> passa(r,"analista")), "analista"), EXC_F.analista, "Todos");
  opc("exc-f-med", EXC_MED.map(m=> m.k), EXC_F.med, "Todas", k=> excMed(k).nome);
  if($("exc-f-dop").value !== EXC_F.dop) $("exc-f-dop").value = EXC_F.dop;

  const lista = base.filter(r=> passa(r));
  const semMed = base.filter(r=> passa(r, "med"));
  const em = EXC.em ? new Date(EXC.em) : null;
  $("exc-subtitle").textContent = [EXC_F.reg || "Todas as regionais", excPerNome(EXC_F.per) + (EXC_F.per === EXC.periodos[EXC.periodos.length-1] ? " (parcial)" : ""),
    "regras vigentes desde 01/09/2026", em ? "lido às " + em.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}) : ""].filter(Boolean).join(" · ");

  // indicadores
  const cont = k => semMed.filter(r=> r.cls===k).length;
  const tot = semMed.length || 1;
  const pct = n => (n/tot*100).toFixed(1).replace(".",",") + "%";
  const inC = cont("icrit"), inN = cont("inota");
  const temBonus = semMed.some(r=> r.bTot !== "" && r.bTot != null);
  const bonus = temBonus ? semMed.reduce((s,r)=> s + (+r.bTot||0), 0) : semMed.reduce((s,r)=> s + (excMed(r.cls).fixo || 0), 0);
  const bFixo = semMed.reduce((s,r)=> s + (+r.bFixo||0), 0), bVar = semMed.reduce((s,r)=> s + (+r.bVar||0), 0);
  renderKpis("exc-kpis", [
    {label:"Agências avaliadas", value:sdNum(semMed.length), icon:"🏪", sub: sdNum(semMed.length - inC) + " aptas nos critérios"},
    {label:"Platina", value:sdNum(cont("platina")), icon:"🏆", sub: pct(cont("platina")) + " · nota ≥ 90"},
    {label:"Ouro", value:sdNum(cont("ouro")), icon:"🏆", sub: pct(cont("ouro")) + " · nota ≥ 80"},
    {label:"Prata", value:sdNum(cont("prata")), icon:"🏆", sub: pct(cont("prata")) + " · nota ≥ 70"},
    {label:"Bronze", value:sdNum(cont("bronze")), icon:"🏆", sub: pct(cont("bronze")) + " · nota ≥ 60"},
    {label:"Inaptas", value:sdNum(inC + inN), icon:"🚫", cls:(inC+inN)?"crit":"", sub: sdNum(inC) + " critérios · " + sdNum(inN) + " nota ≤ 59"},
    {label: temBonus ? "Bônus do programa" : "Bônus fixo estimado", value:"R$ " + (bonus >= 1000 ? (bonus/1000).toFixed(1).replace(".",",") + "k" : sdNum(bonus)), icon:"💰",
     sub: temBonus ? "fixo " + excReais(bFixo).replace(",00","") + " + variável " + excReais(bVar) : "+ % do faturamento"}
  ]);
  // cor do ícone de medalha nos cards
  [...$("exc-kpis").children].forEach((c,i)=>{ const m = [null,"platina","ouro","prata","bronze"][i]; const ic = c.querySelector(".kpi-label .ti"); if(m && ic){ ic.className = "ti ti-award"; ic.style.color = excMed(m).cor; } });

  // distribuição
  const dist = EXC_MED.map(m=> ({m, n:cont(m.k)}));
  $("exc-dist").innerHTML = `<div class="exc-stack">${dist.filter(d=> d.n).map(d=> `<div data-med="${d.m.k}" title="${esc(d.m.nome)}: ${d.n}" style="width:${d.n/tot*100}%;background:${d.m.cor}">${d.n/tot >= 0.04 ? d.n : ""}</div>`).join("") || '<div style="width:100%;background:var(--grid);color:var(--text-muted)">sem agências nesse filtro</div>'}</div>
    <div class="exc-leg">${dist.map(d=> `<div class="exc-lg${EXC_F.med===d.m.k?" sel":""}" data-med="${d.m.k}"><div class="exc-md exc-${d.m.cls}"><i class="ti ${d.m.k==="icrit"?"ti-ban":d.m.k==="inota"?"ti-chart-arrows-vertical":"ti-award"}"></i></div><div><b>${sdNum(d.n)}</b><span>${esc(d.m.nome)}${d.m.fixo ? " · R$" + d.m.fixo + " + " + d.m.pct + "%" : ""}</span></div></div>`).join("")}</div>`;
  $("exc-dist").querySelectorAll("[data-med]").forEach(el=> el.onclick = ()=>{ EXC_F.med = EXC_F.med === el.dataset.med ? "" : el.dataset.med; EXC_TODAS = false; renderExc(); });

  // motivos de inaptidão
  const mot = {};
  semMed.forEach(r=>{ if(r.cls==="inota") mot["Nota abaixo de 60"] = (mot["Nota abaixo de 60"]||0) + 1; if(r.cls==="icrit") excMotivos(r).forEach(m=> mot[m] = (mot[m]||0) + 1); });
  const mots = Object.entries(mot).sort((a,b)=> b[1]-a[1]);
  const mx = Math.max(1, ...mots.map(m=> m[1]));
  $("exc-motivos").innerHTML = mots.length ? `<div class="exc-mot">${mots.map(([k,n])=> `<div class="exc-mr"><span>${esc(k)}</span><div class="exc-trk"><div style="width:${n/mx*100}%"></div></div><b>${sdNum(n)}</b></div>`).join("")}</div>` : '<div class="empty-state" style="padding:14px">Nenhuma agência inapta nesse filtro. 🎉</div>';

  // onde mais perdem pontos
  const avaliadas = semMed.filter(r=> r.cls !== "icrit");
  const perdas = EXC_IND_INFO.filter(i=> i.k !== "bags").map(i=>{
    let soma = 0, n = 0; avaliadas.forEach(r=>{ const p = r["p_"+i.k]; if(p === "" || p == null) return; n++; soma += Math.max(0, excRegua(i, r).max - p); });
    return {i, soma, n};
  }).filter(x=> x.n);
  const mp = Math.max(1, ...perdas.map(x=> x.soma));
  const pens = EXC_PEN.map(x=> ({x, n: avaliadas.filter(r=> +r[x.k] > 0).length})).filter(y=> y.n).sort((a,b)=> b.n-a.n);
  const mpn = Math.max(1, ...pens.map(y=> y.n));
  $("exc-pens").innerHTML = pens.length ? `<div class="exc-mot">${pens.map(y=> `<div class="exc-mr"><span>${esc(y.x.nome)}</span><div class="exc-trk"><div style="width:${y.n/mpn*100}%;background:#ef9f27"></div></div><b>${sdNum(y.n)}</b></div>`).join("")}</div>`
    : '<div class="empty-state" style="padding:14px">Nenhuma agência com pênalti nesse filtro.</div>';
  $("exc-perdas").innerHTML = perdas.length ? `<div class="exc-mot">${perdas.sort((a,b)=> b.soma-a.soma).map(x=> `<div class="exc-mr"><span>${esc(x.i.nome)}</span><div class="exc-trk"><div style="width:${x.soma/mp*100}%;background:#ef9f27"></div></div><b>${sdNum(x.soma)}</b></div>`).join("")}</div>`
    : '<div class="empty-state" style="padding:14px">A planilha não trouxe os pontos por indicador.</div>';

  // tabela: quem está mais perto de subir primeiro; inaptas por critério no fim
  const ord = {platina:5, ouro:1, prata:1, bronze:1, inota:2, icrit:3};
  const linhas = lista.map(r=> Object.assign(r, { falta: excFalta(r, r.cls) }))
    .sort((a,b)=> (ord[a.cls]-ord[b.cls]) || ((a.falta.pts==null?99:a.falta.pts) - (b.falta.pts==null?99:b.falta.pts)) || ((b.notaN||0)-(a.notaN||0)));
  const LIM = 100, vis = EXC_TODAS ? linhas.slice(0, 3000) : linhas.slice(0, LIM);
  const bdg = cls => { const m = excMed(cls); return `<span class="exc-bdg exc-${m.cls}"><i class="ti ${cls==="icrit"?"ti-ban":cls==="inota"?"ti-chart-arrows-vertical":"ti-award"}"></i>${cls==="icrit"?"Inapto · critério":cls==="inota"?"Inapto · nota":m.nome}</span>`; };
  const mini = r => `<div class="exc-mini">${EXC_IND_INFO.filter(i=> i.k!=="bags").map(i=>{ const p = r["p_"+i.k]; if(p === "" || p == null) return `<span class="exc-na" title="${esc(i.nome)}">–</span>`; const mx = excRegua(i, r).max; const c = p >= mx ? "exc-ok" : p > 0 ? "exc-mid" : "exc-bad"; return `<span class="${c}" title="${esc(i.nome)}: ${p}/${mx}">${p}</span>`; }).join("")}</div>`;
  $("exc-tab").innerHTML = `<thead><tr><th>Agência</th><th>Regional</th><th>Analista</th><th>Medalha</th><th>Nota</th><th title="RR · Lead time · Same Day · Horário semana · Horário sábado · OTP · FIFO">Pontos <span style="font-weight:400">(RR·LT·SD·Sem·Sáb·OTP·FIFO)</span></th><th class="num">Pênaltis</th><th>Motivo / o que falta</th></tr></thead><tbody>`
    + (vis.map(r=> `<tr data-dop="${esc(r.dop)}"${EXC_SEL===r.dop?' class="sel"':""}><td><b>${esc(r.nome || "—")}</b><span class="hist-rank-sub">DOP ${esc(r.dop)}${r.cidade ? " · " + esc(r.cidade) : ""}</span></td>`
      + `<td>${esc(r.reg || "—")}<span class="hist-rank-sub">${esc([r.sub, r.station].filter(Boolean).join(" · ") || "—")}</span></td><td>${esc(r.analista || "—")}</td><td>${bdg(r.cls)}</td>`
      + `<td>${r.cls==="icrit" || r.notaN==null ? '<span style="color:var(--text-muted)">—</span>' : `<div class="exc-nota"><b>${Math.round(r.notaN)}</b><div class="exc-nb"><div style="width:${Math.max(0,Math.min(100,r.notaN))}%;background:${excMed(r.cls).cor}"></div></div></div>`}</td>`
      + `<td>${r.cls==="icrit" ? '<span style="color:var(--text-muted)">não pontuada</span>' : mini(r)}</td>`
      + `<td class="num">${r.cls==="icrit" || r.pen==="" || r.pen==null ? "—" : (r.pen ? "−" + r.pen : "0")}</td><td class="exc-falta">${r.cls==="icrit" ? "<b>" + esc(r.falta.txt) + "</b>" : r.falta.txt}</td></tr>`).join("")
      || '<tr><td colspan="8"><div class="empty-state">Nenhuma agência nesse filtro.</div></td></tr>') + "</tbody>";
  $("exc-tab").querySelectorAll("tbody tr[data-dop]").forEach(tr=> tr.onclick = ()=>{ EXC_SEL = EXC_SEL === tr.dataset.dop ? "" : tr.dataset.dop; renderExc(); if(EXC_SEL) $("exc-det").scrollIntoView({behavior:"smooth", block:"nearest"}); });
  $("exc-tab-hint").textContent = sdNum(linhas.length) + " agências · ordenado por quem está mais perto de subir de medalha · clique para ver o detalhe";
  const more = $("exc-more");
  more.style.display = linhas.length > LIM ? "" : "none";
  more.textContent = EXC_TODAS ? "− Mostrar só as " + LIM + " primeiras" : "+ Ver todas as " + sdNum(linhas.length) + " agências";

  renderExcDetalhe(base);
}

function renderExcDetalhe(base){
  const el = document.getElementById("exc-det");
  const r = EXC_SEL && base.find(x=> x.per === EXC_F.per && String(x.dop) === String(EXC_SEL));
  if(!r){ el.style.display = "none"; return; }
  el.style.display = "";
  const m = excMed(r.cls), f = excFalta(r, r.cls);
  const barras = EXC_IND_INFO.map(i=>{
    const p = r["p_"+i.k], v = r["v_"+i.k];
    if((p === "" || p == null) && i.k === "bags") return "";
    const tem = !(p === "" || p == null), mx = excRegua(i, r).max;
    return `<div class="exc-br2"><span>${esc(i.nome)}${v !== "" && v != null ? " · " + esc(excFmtInd(i.k, v)) : ""}</span><div class="exc-trk"><div style="width:${tem ? Math.min(100, p/mx*100) : 0}%"></div></div><b>${tem ? p + "/" + mx : "—"}</b></div>`;
  }).join("") + EXC_PEN.filter(x=> +r[x.k] > 0).map(x=> `<div class="exc-br2" style="color:var(--critical)"><span>Pênalti · ${esc(x.nome)}</span><div></div><b>−${r[x.k]}</b></div>`).join("")
    + (r.pen && !EXC_PEN.some(x=> +r[x.k] > 0) ? `<div class="exc-br2" style="color:var(--critical)"><span>Pênaltis</span><div></div><b>−${r.pen}</b></div>` : "")
    + (r.notaN != null && r.cls !== "icrit" ? `<div class="exc-br2" style="font-weight:700;border-top:1px solid var(--grid);padding-top:8px"><span>Nota final</span><div></div><b>${Math.round(r.notaN)}</b></div>` : "");
  const ok = (c, t) => `<div><i class="ti ${c ? "ti-circle-check" : "ti-circle-x"}" style="color:${c ? "var(--good)" : "var(--critical)"};font-size:17px"></i>${t}</div>`;
  const hist = EXC.periodos.map(p=>{ const x = base.find(y=> y.per === p && String(y.dop) === String(r.dop)); return x ? `<span>${excPerNome(p)}:</span><span class="exc-bdg exc-${excMed(x.cls).cls}">${x.cls==="icrit"?"Inapto · critério":x.cls==="inota"?"Inapto · nota":excMed(x.cls).nome}</span>` : ""; }).join("");
  const prox = r.cls === "platina" ? "Agência na <b>medalha máxima</b> (Platina · R$500 + 4%)."
    : r.cls === "icrit" ? `Fora do programa neste mês: <b>${esc(f.txt)}</b>.`
    : `${f.txt.replace(/^Faltam/, "Faltam").replace(" p/ ", " para ")}${f.alvo && f.alvo.fixo ? " (R$" + f.alvo.fixo + " + " + f.alvo.pct + "%)" : ""}.`
      + (f.ganhos.length ? `<br>Onde ganhar pontos: ${f.ganhos.slice(0,3).map(g=> `<b>${esc(g.i.nome)}</b> (+${g.ganho}${g.ate > g.ganho ? ", até +" + g.ate : ""})`).join(" · ")}.` : "");
  el.innerHTML = `<div class="card-head"><div class="card-title">Detalhe · ${esc(r.nome || "DOP " + r.dop)} <span class="exc-bdg exc-${m.cls}" style="margin-left:6px"><i class="ti ti-award"></i>${r.cls==="icrit"?"Inapto · critério":r.cls==="inota"?"Inapto · nota":m.nome}${r.notaN!=null && r.cls!=="icrit" ? " · " + Math.round(r.notaN) + " pts" : ""}</span></div><span class="card-link" id="exc-det-fechar">Fechar ✕</span></div>
    <div class="exc-det"><div>${barras}</div><div>
      <div style="font-size:12.5px;font-weight:600;margin-bottom:8px">Critérios de entrada</div>
      <div class="exc-chk">${ok(!excSim(r.improd), "Produtiva no período")}${ok(!excNao(r.nf), "Emitiu e validou NF no SVP")}${ok(!excSim(r.fraude), "Sem advertência de fraude (60 dias)")}${ok(!excSim(r.notif), "Sem notificação (30 dias)")}${ok(!excSim(r.inativo), "Ativa o mês todo")}</div>
      <div class="exc-prox">${prox}</div>
      ${r.bTot !== "" && r.bTot != null ? `<div style="font-size:12.5px;margin-top:10px;color:var(--text-secondary)">Bônus do mês: <b style="color:var(--text-primary)">${excReais(r.bTot)}</b> (fixo ${excReais(r.bFixo)} + variável ${excReais(r.bVar)})${r.fat ? " · faturamento " + excReais(r.fat) : ""}</div>` : ""}
      <div class="exc-hist">${hist}</div>
    </div></div>`;
  document.getElementById("exc-det-fechar").onclick = ()=>{ EXC_SEL = ""; renderExc(); };
}

(function(){
  const $ = id => document.getElementById(id);
  if(!$("exc-f-per")) return;
  const re = ()=>{ EXC_TODAS = false; renderExc(); };
  $("exc-f-per").addEventListener("change", e=>{ EXC_F.per = e.target.value; EXC_SEL = ""; re(); });
  $("exc-f-reg").addEventListener("change", e=>{ EXC_F.reg = e.target.value; EXC_F.sub = ""; re(); });
  $("exc-f-sub").addEventListener("change", e=>{ EXC_F.sub = e.target.value; re(); });
  $("exc-f-analista").addEventListener("change", e=>{ EXC_F.analista = e.target.value; re(); });
  $("exc-f-med").addEventListener("change", e=>{ EXC_F.med = e.target.value; re(); });
  let t; $("exc-f-dop").addEventListener("input", e=>{ clearTimeout(t); t = setTimeout(()=>{ EXC_F.dop = e.target.value; re(); }, 250); });
  $("exc-limpar").addEventListener("click", ()=>{ Object.assign(EXC_F, {sub:"", dop:"", analista:"", med:""}); EXC_SEL = ""; re(); });
  $("exc-refresh").addEventListener("click", ()=>{ $("exc-subtitle").textContent = "atualizando…"; loadExc(true); });
  $("exc-more").addEventListener("click", ()=>{ EXC_TODAS = !EXC_TODAS; renderExc(); });
})();
// ==================== QUEM ESTÁ ACESSANDO (rodapé do menu) ====================
// ?tipo=quem (Quem.gs) devolve o e-mail Shopee de quem abriu o painel.
// O nome sai do e-mail (hellen.mirla@shopee.com → Hellen Mirla).
// Fica guardado no navegador, então aparece na hora nas próximas visitas.
function quemMostrar(email){
  if(!email) return;
  const partes = email.split("@")[0].split(/[._-]+/).filter(Boolean);
  const cap = w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
  const nome = partes.map(cap).join(" ") || email;
  const ini = partes.length > 1 ? partes[0][0] + partes[partes.length-1][0] : (partes[0]||"?").slice(0,2);
  const $ = id => document.getElementById(id);
  if(!$("quem")) return;
  $("quem-av").textContent = ini.toUpperCase();
  $("quem-nome").textContent = nome;
  $("quem-email").textContent = email;
  $("quem").title = "Acessando como " + email;
  $("quem").hidden = false;
}
(function(){
  let salvo = ""; try{ salvo = localStorage.getItem("quemEmail") || ""; }catch(e){}
  if(salvo) quemMostrar(salvo);
  setTimeout(()=>{
    const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
    fetchViaIframe(API_URL + sep + "tipo=quem", 60000).then(j=>{
      if(j && j.email){ quemMostrar(j.email); try{ localStorage.setItem("quemEmail", j.email); }catch(e){} }
    }).catch(()=>{ /* sem a rota ?tipo=quem: o rodapé só não mostra o nome */ });
  }, 3000);
})();
// ==================== FALHA DE OTP (FM) ====================
// ?tipo=otp (OTP.gs) — planilha "[SPX BR] FM One Time Password", aba "BD PUDO".
// Regional 4, últimos 35 dias. A planilha atualiza em tempo real: o painel
// busca de novo a cada 5 min (o Apps Script guarda a leitura por 5 min).
// Falha de OTP = otp_status "otp_fail". % falha = tasks com falha ÷ tasks.
let OTP = null, OTP_PEND = null, OTP_ERRO = ""; // OTP_ERRO: última atualização que falhou (fica no subtítulo)
const OTP_F = { sub:"__default__", station:"", transp:"", tipo:"", analista:"", per:"hoje", ini:"", fim:"", busca:"" }; // per "custom" = datas do calendário
const OTP_EXP = { dop:false, drv:false, tab:false };
const OTP_REFRESH_MS = 5 * 60 * 1000, OTP_LIM = 15, OTP_LIM_TAB = 100;
const otpCacheLer = ()=> ldIdb("readonly", st=> st.get("otp")).catch(()=>null);
const otpCacheSalvar = json => ldIdb("readwrite", st=> st.put({ salvoEm: Date.now(), json }, "otp")).catch(()=>{});
const otpAddDia = (iso, n)=>{ const p = iso.split("-"); return new Date(Date.UTC(+p[0], +p[1]-1, +p[2]+n)).toISOString().slice(0,10); };
const otpPct = (f, t) => t ? (f/t*100).toFixed(1).replace(".",",") + "%" : "—";
const otpVelho = ()=> !OTP || !OTP.em || Date.now() - new Date(OTP.em).getTime() > OTP_REFRESH_MS;

// Sub-regional pela station (mesmo de/para do resto do painel); se a station
// não aparecer em nenhuma outra base, usa a coluna "Regional PUDO" da planilha.
function otpSubMap(){
  const m = {};
  try{ DATA.forEach(d=>{ if(d.estacao && d.subreg && d.subreg !== "Não informado" && !m[d.estacao]) m[d.estacao] = d.subreg; }); }catch(e){}
  try{ CO_ROWS.forEach(r=>{ if(r.station && r.sub && !m[r.station]) m[r.station] = r.sub; }); }catch(e){}
  try{ BL_ROWS.forEach(r=>{ if(r.station && r.sub && !m[r.station]) m[r.station] = r.sub; }); }catch(e){}
  return m;
}
function otpAtualizarSubs(){
  const m = otpSubMap();
  OTP.rows.forEach(r=>{ r.sub = m[r.station] || r.regPudo || "—"; });
}
function otpAplicar(json){
  const num = new Set(json.num || []);
  const rows = json.rows.map(l=>{ const o = {}; json.cols.forEach((c,j)=>{ o[c] = num.has(c) ? (+l[j]||0) : json.dic[j][l[j]]; }); return o; });
  OTP = { hoje: json.hoje || histHoje(), em: json.atualizadoEm || "", rows,
          dias: [...new Set(rows.map(r=>r.data))].sort() };
  otpAtualizarSubs();
  if(OTP_F.sub === "__default__") OTP_F.sub = OTP.rows.some(r=>r.sub==="CO") ? "CO" : "";
  const box = document.getElementById("otp-loading"); if(box) box.innerHTML = "";
  const ct = document.getElementById("otp-conteudo"); if(ct) ct.style.display = "";
  if(document.getElementById("sec-otp").classList.contains("active")) renderOtp();
  try{ if(DATA && DATA.length) renderKpis("kpi-grid-extra", kpiCardsSecondary(CURRENT_ROWS || filtered())); }catch(e){}
}
function loadOtp(silencioso){
  const box = document.getElementById("otp-loading");
  if(!silencioso && !OTP){ box.innerHTML = loaderHtml("Carregando as falhas de OTP…"); document.getElementById("otp-conteudo").style.display = "none"; }
  if(OTP_PEND) return OTP_PEND;
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  OTP_PEND = fetchViaIframe(API_URL + sep + "tipo=otp", 120000).then(json=>{
    if(json && json.erro) throw new Error(json.erro);
    if(!json || !json.cols || !Array.isArray(json.rows)) throw new Error("resposta sem dados — confira se o OTP.gs e a rota ?tipo=otp do webapp.gs foram publicados");
    OTP_ERRO = "";
    otpAplicar(json);
    otpCacheSalvar(json);
  }).catch(err=>{
    console.error("Falha de OTP:", err);
    if(OTP){ OTP_ERRO = err.message; if(document.getElementById("sec-otp").classList.contains("active")) renderOtp(); return; }
    if(!silencioso || document.getElementById("sec-otp").classList.contains("active")){
      box.innerHTML = '<div class="empty-state">⚠ Não foi possível carregar as falhas de OTP (' + esc(err.message) + '). <a href="#" id="otp-retry">Tentar de novo</a></div>';
      const a = document.getElementById("otp-retry"); if(a) a.onclick = ev=>{ ev.preventDefault(); loadOtp(); };
    }
  }).finally(()=>{ OTP_PEND = null; });
  return OTP_PEND;
}
async function otpCacheCarregar(){
  const c = await otpCacheLer();
  if(!c || !c.json || OTP) return;
  try{ otpAplicar(c.json); }catch(e){ console.warn("OTP cache:", e); }
}
// (setTimeout: o ldIdb usa o LD_IDB, que é declarado mais abaixo no arquivo)
setTimeout(otpCacheCarregar, 0);
setTimeout(()=>{ if(!OTP_PEND && otpVelho()) loadOtp(true); }, 5000);
// tempo real: busca de novo a cada 5 min enquanto a página está visível
setInterval(()=>{ if(!document.hidden && !OTP_PEND) loadOtp(true); }, OTP_REFRESH_MS);

function otpPassa(r, ignorar){
  return (ignorar==="sub" || !OTP_F.sub || r.sub===OTP_F.sub)
    && (ignorar==="station" || !OTP_F.station || r.station===OTP_F.station)
    && (ignorar==="transp" || !OTP_F.transp || r.transp===OTP_F.transp)
    && (ignorar==="tipo" || !OTP_F.tipo || r.tipo===OTP_F.tipo)
    && (ignorar==="analista" || !OTP_F.analista || r.analista===OTP_F.analista);
}
// período escolhido → função que diz se o dia entra
function otpPeriodo(){
  const h = OTP.hoje, ontem = otpAddDia(h, -1);
  const semHoje = (OTP.rows.find(r=>r.data===h) || OTP.rows.filter(r=>r.data<=h).sort((a,b)=>a.data<b.data?1:-1)[0] || {}).semana;
  const P = {
    hoje:   {rot:"hoje (" + fmtDiaBR(h) + ")", ok: r=> r.data===h},
    ontem:  {rot:"D-1 (" + fmtDiaBR(ontem) + ")", ok: r=> r.data===ontem},
    semana: {rot:"semana " + (semHoje||""), ok: r=> r.semana===semHoje},
    d7:     {rot:"últimos 7 dias", ok: r=> r.data > otpAddDia(h,-7) && r.data <= h},
    d30:    {rot:"últimos 30 dias", ok: r=> r.data > otpAddDia(h,-30) && r.data <= h}
  };
  if(OTP_F.per === "custom" && OTP_F.ini && OTP_F.fim){
    const a = OTP_F.ini, b = OTP_F.fim;
    return {rot: a===b ? fmtDiaBR(a) : fmtDiaBR(a) + " a " + fmtDiaBR(b), ok: r=> r.data >= a && r.data <= b, ini:a, fim:b};
  }
  const p = P[OTP_F.per] || P.hoje;
  // datas que o preset cobre (para preencher o calendário)
  const ds = OTP.dias.filter(d=> p.ok({data:d, semana:(OTP.rows.find(r=>r.data===d)||{}).semana}));
  const faixa = { hoje:[h,h], ontem:[ontem,ontem], d7:[otpAddDia(h,-6),h], d30:[otpAddDia(h,-29),h] }[OTP_F.per]
             || (ds.length ? [ds[0], ds[ds.length-1]] : [h,h]);
  return Object.assign({ini:faixa[0], fim:faixa[1]}, p);
}
function otpAgrupar(lista, chave){
  const m = new Map();
  lista.forEach(r=>{
    const k = chave(r) || "—";
    const g = m.get(k) || {k, t:0, f:0, qtdF:0, ult:null, r};
    g.t++; if(r.falha){ g.f++; g.qtdF += r.qtd; if(!g.ult || r.data >= g.ult.data) g.ult = r; }
    m.set(k, g);
  });
  return [...m.values()];
}
// barras com % (cor pela gravidade); valor = falhas
function otpBarras(elId, grupos, sel, onClick, vazio){
  const el = document.getElementById(elId); if(!el) return;
  if(!grupos.length){ el.innerHTML = '<div class="empty-state">' + (vazio || "Sem dados nesse filtro.") + '</div>'; return; }
  const max = Math.max(...grupos.map(g=>g.v)) || 1;
  el.innerHTML = grupos.map((g,i)=>{
    const cls = sel && g.label===sel ? "sel" : (sel ? "dim" : "");
    return `<div class="sd-bar-row ${cls}" data-i="${i}" ${onClick?"":'style="cursor:default"'}>
      <div class="sd-bar-label" title="${esc(g.label)}">${esc(g.label)}</div>
      <div class="sd-bar-track"><div class="sd-bar-fill" style="width:${(g.v/max*100).toFixed(2)}%${g.cor?";background:"+g.cor:""}"></div></div>
      <div class="sd-bar-val">${g.txt}</div>
    </div>`;
  }).join("");
  el.querySelectorAll(".sd-bar-row").forEach(row=>{
    const g = grupos[+row.dataset.i];
    row.addEventListener("mousemove", ev=> sdTip(`<div class="t">${esc(g.label)}</div><div class="r">Tasks <b>${sdNum(g.t)}</b></div><div class="r">Falhas de OTP <b>${sdNum(g.f)}</b></div><div class="r">% falha <b>${otpPct(g.f,g.t)}</b></div>`, ev));
    row.addEventListener("mouseleave", ()=> sdTip(null));
    if(onClick) row.addEventListener("click", ()=>{ sdTip(null); onClick(g.label); });
  });
}
const otpCor = (f,t) => !t ? "" : f/t >= 0.10 ? "var(--critical)" : f/t >= 0.05 ? "var(--warning)" : "var(--good)";

function renderOtp(){
  if(!OTP) return;
  otpAtualizarSubs();
  const $ = id => document.getElementById(id);
  const u = (lista, k) => [...new Set(lista.map(r=>r[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
  const opcoes = (id, valores, atual, vazio, rot) => { $(id).innerHTML = `<option value="">${vazio}</option>` + valores.map(v=>`<option value="${esc(v)}"${v===atual?" selected":""}>${esc(rot ? rot(v) : v)}</option>`).join(""); };
  opcoes("otp-f-sub", u(OTP.rows,"sub"), OTP_F.sub, "Todas");
  opcoes("otp-f-station", u(OTP.rows.filter(r=>otpPassa(r,"station")),"station"), OTP_F.station, "Todas");
  opcoes("otp-f-transp", u(OTP.rows.filter(r=>otpPassa(r,"transp")),"transp"), OTP_F.transp, "Todas", v=> (typeof coTransp === "function" ? coTransp(v) : v));
  opcoes("otp-f-tipo", u(OTP.rows.filter(r=>otpPassa(r,"tipo")),"tipo"), OTP_F.tipo, "Todos");
  opcoes("otp-f-analista", u(OTP.rows.filter(r=>otpPassa(r,"analista")),"analista"), OTP_F.analista, "Todos");
  // calendário: limites = dias que existem na base; valores = período atual
  const perAtual = otpPeriodo();
  ["otp-f-ini","otp-f-fim"].forEach((id,i)=>{ const el = $(id); if(!el) return;
    if(OTP.dias.length){ el.min = OTP.dias[0]; el.max = OTP.hoje > OTP.dias[OTP.dias.length-1] ? OTP.hoje : OTP.dias[OTP.dias.length-1]; }
    el.value = i ? perAtual.fim : perAtual.ini; });
  document.querySelectorAll("#otp-periodo button").forEach(b=> b.classList.toggle("active", b.dataset.p===OTP_F.per));
  const em = OTP.em ? new Date(OTP.em) : null;
  // mostra a DATA da leitura quando não é de hoje (antes só a hora, e uma cópia velha parecia nova)
  const emTxt = !em ? "—" : (em.toDateString() === new Date().toDateString() ? "" : em.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"}) + " ")
    + "às " + em.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
  $("otp-subtitle").textContent = "— planilha lida " + emTxt + " · atualiza sozinho a cada 5 min"
    + (OTP_ERRO ? " · ⚠ não consegui atualizar agora (" + OTP_ERRO + "); mostrando a última leitura salva" : "");

  const per = otpPeriodo();
  const base = OTP.rows.filter(r=>otpPassa(r));
  const lista = base.filter(per.ok);
  const falhas = lista.filter(r=>r.falha);
  const ontem = otpAddDia(OTP.hoje, -1);
  const bOntem = base.filter(r=>r.data===ontem), fOntem = bOntem.filter(r=>r.falha).length;
  renderKpis("otp-kpis", [
    {label:"Tasks · " + per.rot, value:sdNum(lista.length), icon:"📋", sub: sdNum(new Set(lista.map(r=>r.dop||r.pup)).size) + " DOPs · " + sdNum(new Set(lista.map(r=>r.driver)).size) + " motoristas"},
    {label:"Falhas de OTP", value:sdNum(falhas.length), icon:"🔐", cls: falhas.length?"crit":"", sub: sdNum(new Set(falhas.map(r=>r.dop||r.pup)).size) + " DOPs com falha"},
    {label:"% Falha de OTP", value:otpPct(falhas.length, lista.length), icon:"📉", cls: lista.length && falhas.length/lista.length>=0.05 ? "warn" : "",
      sub: OTP_F.per==="ontem" ? "" : "D-1: " + otpPct(fOntem, bOntem.length)},
    {label:"Pacotes nas tasks com falha", value:sdNum(falhas.reduce((t,r)=>t+r.qtd,0)), icon:"📦", sub: sdNum(falhas.reduce((t,r)=>t+r.onhold,0)) + " pedidos on hold"},
    {label:"Falha por No Show", value:sdNum(falhas.filter(r=>/no show/i.test(r.occ)).length), icon:"🚫", sub:"das falhas, com ocorrência No Show"}
  ]);

  // % por dia (últimos 14 dias com dado), com os filtros mas sem o período
  const dias = OTP.dias.filter(d=> d <= OTP.hoje).slice(-14).reverse();
  const porDia = otpAgrupar(base.filter(r=>dias.includes(r.data)), r=>r.data);
  const mDia = new Map(porDia.map(g=>[g.k,g]));
  otpBarras("otp-chart-dia", dias.filter(d=>mDia.has(d)).map(d=>{ const g = mDia.get(d);
    return {label: fmtDiaBR(d) + " " + ["dom","seg","ter","qua","qui","sex","sáb"][new Date(d+"T12:00:00Z").getUTCDay()], v: g.f/g.t, t:g.t, f:g.f,
      txt: otpPct(g.f,g.t) + " · " + sdNum(g.f), cor: otpCor(g.f,g.t)}; }), "", null);
  // falhas por station (no período) — clique filtra
  const st = otpAgrupar(lista, r=>r.station).filter(g=>g.f>0).sort((a,b)=>b.f-a.f).slice(0,15);
  otpBarras("otp-chart-station", st.map(g=>({label:g.k, v:g.f, t:g.t, f:g.f, txt: sdNum(g.f) + " · " + otpPct(g.f,g.t), cor: otpCor(g.f,g.t)})), OTP_F.station,
    v=>{ OTP_F.station = OTP_F.station===v ? "" : v; renderOtp(); }, "Nenhuma falha de OTP nesse recorte. 🎉");

  // rankings
  const tab = (id, cab, linhas, vazio) => { $(id).innerHTML = "<thead><tr>" + cab.map(c=>`<th>${c}</th>`).join("") + "</tr></thead><tbody>" + (linhas.join("") || `<tr><td colspan="${cab.length}"><div class="empty-state">${vazio}</div></td></tr>`) + "</tbody>"; };
  const pctBadge = g => `<span class="badge ${g.f/g.t>=0.10?"critical":g.f/g.t>=0.05?"warning":"good"}"><span class="ic"></span>${otpPct(g.f,g.t)}</span>`;
  const mais = (id, n, lim, aberto, txt) => { const b = $(id); b.style.display = n > lim ? "" : "none"; b.textContent = aberto ? "− Mostrar só os " + lim + " primeiros" : "+ Ver todos os " + n + " " + txt; };

  const dops = otpAgrupar(lista, r=>r.dop||r.pup).filter(g=>g.f>0).sort((a,b)=>b.f-a.f || b.f/b.t-a.f/a.t);
  tab("otp-tab-dop", ["#","DOP","Station","Sub","Analista","Tasks","Falhas","% falha","Pacotes","Última ocorrência"],
    (OTP_EXP.dop ? dops : dops.slice(0,OTP_LIM)).map((g,i)=>`<tr><td>${i+1}</td><td><b>${esc(g.k)}</b></td><td>${esc(g.r.station)}</td><td>${esc(g.r.sub)}</td><td>${esc(g.r.analista||"—")}</td><td>${sdNum(g.t)}</td><td><b style="color:var(--critical)">${sdNum(g.f)}</b></td><td>${pctBadge(g)}</td><td>${sdNum(g.qtdF)}</td><td>${g.ult ? fmtDiaBR(g.ult.data) + " · " + esc(g.ult.occ||"—") : "—"}</td></tr>`),
    "Nenhuma falha de OTP nesse recorte. 🎉");
  mais("otp-dop-more", dops.length, OTP_LIM, OTP_EXP.dop, "DOPs");

  const drv = otpAgrupar(lista, r=>r.driver).filter(g=>g.f>0).sort((a,b)=>b.f-a.f || b.f/b.t-a.f/a.t);
  tab("otp-tab-drv", ["#","Motorista","Transportadora","Station","Tasks","Falhas","% falha"],
    (OTP_EXP.drv ? drv : drv.slice(0,OTP_LIM)).map((g,i)=>`<tr><td>${i+1}</td><td><b>${esc(g.k)}</b></td><td>${esc(typeof coTransp==="function" ? coTransp(g.r.transp) : g.r.transp)}</td><td>${esc(g.r.station)}</td><td>${sdNum(g.t)}</td><td><b style="color:var(--critical)">${sdNum(g.f)}</b></td><td>${pctBadge(g)}</td></tr>`),
    "Nenhuma falha de OTP nesse recorte. 🎉");
  mais("otp-drv-more", drv.length, OTP_LIM, OTP_EXP.drv, "motoristas");

  // (quadro "Por analista" retirado a pedido — o filtro Analista continua no topo)

  renderOtpLista(falhas);
}
function renderOtpLista(falhas){
  const q = OTP_F.busca.trim().toLowerCase();
  let l = falhas.slice().sort((a,b)=> a.data<b.data ? 1 : a.data>b.data ? -1 : b.qtd-a.qtd);
  if(q) l = l.filter(r=>[r.task, r.dop, r.pup, r.shop, r.station, r.driver, r.transp, r.occ, r.just, r.analista].join(" ").toLowerCase().includes(q));
  document.getElementById("otp-lista-total").innerHTML = `<b>${l.length.toLocaleString("pt-BR")}</b> ${l.length===1?"falha":"falhas"}`;
  const vis = OTP_EXP.tab ? l.slice(0, 3000) : l.slice(0, OTP_LIM_TAB);
  document.getElementById("otp-tab-lista").innerHTML =
    "<thead><tr><th>Data</th><th>Task</th><th>DOP</th><th>Shop</th><th>Station</th><th>Motorista</th><th>Transportadora</th><th>Pacotes</th><th>On hold</th><th>Ocorrência</th><th>Justificativa</th><th>Tipo</th><th>Analista</th></tr></thead><tbody>"
    + (vis.map(r=>`<tr><td>${fmtDiaBR(r.data)}</td><td style="font-size:11px">${esc(r.task||"—")}</td><td><b>${esc(r.dop||r.pup)}</b></td><td>${esc(r.shop)}</td><td>${esc(r.station)}</td>`
      + `<td style="max-width:180px;overflow:hidden;text-overflow:ellipsis" title="${esc(r.driver)}">${esc(r.driver||"—")}</td><td>${esc(typeof coTransp==="function" ? coTransp(r.transp) : r.transp)}</td><td>${sdNum(r.qtd)}</td><td>${sdNum(r.onhold)}</td>`
      + `<td>${esc(r.occ||"—")}</td><td style="max-width:220px;overflow:hidden;text-overflow:ellipsis" title="${esc(r.just)}">${esc(r.just||"—")}</td><td>${esc(r.tipo)}</td><td>${esc(r.analista||"—")}</td></tr>`).join("")
      || '<tr><td colspan="13"><div class="empty-state">Nenhuma falha de OTP nesse recorte. 🎉</div></td></tr>') + "</tbody>";
  const b = document.getElementById("otp-more");
  b.style.display = l.length > OTP_LIM_TAB ? "" : "none";
  b.textContent = OTP_EXP.tab ? "− Mostrar só as " + OTP_LIM_TAB + " primeiras" : "+ Ver todas as " + l.length.toLocaleString("pt-BR") + " falhas" + (l.length>3000 ? " (até 3.000)" : "");
}
(function(){
  const $ = id => document.getElementById(id);
  if(!$("otp-f-sub")) return;
  const re = ()=>{ OTP_EXP.dop = OTP_EXP.drv = OTP_EXP.tab = false; renderOtp(); };
  document.querySelectorAll("#otp-periodo button").forEach(b=> b.addEventListener("click", ()=>{ OTP_F.per = b.dataset.p; OTP_F.ini = OTP_F.fim = ""; re(); }));
  ["otp-f-ini","otp-f-fim"].forEach(id=> $(id).addEventListener("change", ()=>{
    let a = $("otp-f-ini").value, b = $("otp-f-fim").value;
    if(!a && !b) return;
    a = a || b; b = b || a; if(a > b){ const t = a; a = b; b = t; }
    Object.assign(OTP_F, {per:"custom", ini:a, fim:b}); re();
  }));
  $("otp-f-sub").addEventListener("change", e=>{ OTP_F.sub = e.target.value; OTP_F.station = ""; re(); });
  $("otp-f-station").addEventListener("change", e=>{ OTP_F.station = e.target.value; re(); });
  $("otp-f-transp").addEventListener("change", e=>{ OTP_F.transp = e.target.value; re(); });
  $("otp-f-tipo").addEventListener("change", e=>{ OTP_F.tipo = e.target.value; re(); });
  $("otp-f-analista").addEventListener("change", e=>{ OTP_F.analista = e.target.value; re(); });
  $("otp-limpar").addEventListener("click", ()=>{ Object.assign(OTP_F, {sub:"", station:"", transp:"", tipo:"", analista:"", per:"hoje", ini:"", fim:"", busca:""}); $("otp-busca").value = ""; re(); });
  $("otp-refresh").addEventListener("click", ()=>{ $("otp-subtitle").textContent = "— atualizando…"; loadOtp(true); });
  $("otp-dop-more").addEventListener("click", ()=>{ OTP_EXP.dop = !OTP_EXP.dop; renderOtp(); });
  $("otp-drv-more").addEventListener("click", ()=>{ OTP_EXP.drv = !OTP_EXP.drv; renderOtp(); });
  $("otp-more").addEventListener("click", ()=>{ OTP_EXP.tab = !OTP_EXP.tab; renderOtp(); });
  let t; $("otp-busca").addEventListener("input", e=>{ clearTimeout(t); t = setTimeout(()=>{ OTP_F.busca = e.target.value; OTP_EXP.tab = false; renderOtp(); }, 200); });
})();
// Card do Resumo Geral: % de falha de OTP hoje (tempo real), com o D-1 embaixo.
// Respeita os filtros Sub-Regional e Estação do topo.
function kpiCardOtp(){
  if(!OTP) return {label:"% Falha de OTP (hoje)", value:"…", icon:"🔐", sub:"carregando…"};
  otpAtualizarSubs();
  const subs = filters.subreg || [], ests = filters.estacao || [];
  const dopsBusca = filters.dop.length ? new Set((CURRENT_ROWS||[]).map(d=>dopKey(d.dop))) : null;
  const l = OTP.rows.filter(r=> (!subs.length || subs.includes(r.sub)) && (!ests.length || ests.includes(r.station))
    && (!dopsBusca || dopsBusca.has(dopKey(r.dop||r.pup))));
  const h = l.filter(r=>r.data===OTP.hoje), fh = h.filter(r=>r.falha).length;
  const o = l.filter(r=>r.data===otpAddDia(OTP.hoje,-1)), fo = o.filter(r=>r.falha).length;
  return {label:"% Falha de OTP (hoje)", value: otpPct(fh, h.length), icon:"🔐", cls: h.length && fh/h.length>=0.05 ? "warn" : "",
    sub: "<b>" + sdNum(fh) + "</b> " + (fh===1 ? "falha" : "falhas"),
    title:"Tasks de coleta com otp_fail ÷ total de tasks (planilha FM One Time Password, aba BD PUDO). Atualiza a cada 5 min.",
    onClick: ()=>{ const n = document.querySelector('.nav-item[data-section="otp"]'); if(n) n.click(); }};
}
// ==================== STUCK (FM) ====================
// ?tipo=stuck (Stuck.gs) — planilha "SPXOWNFLEET_STUCK", aba "SPXOWNFLEET".
// Uma linha por pacote que ficou pendente no nome do motorista (data da
// coleta, pacote BR, pedido, motorista, transportador, station, loja, valor,
// aging). A sub-regional vem da station (mesmo de/para da aba Falha de OTP).
let ST = null, ST_PEND = null;
const ST_F = { sub:"__default__", station:"", transp:"", drv:"", aging:"", busca:"" };
const ST_EXP = { drv:false, tab:false };
const ST_REFRESH_MS = 15 * 60 * 1000, ST_LIM = 15, ST_LIM_TAB = 100;
const stCacheLer = ()=> ldIdb("readonly", st=> st.get("stuck")).catch(()=>null);
const stCacheSalvar = json => ldIdb("readwrite", st=> st.put({ salvoEm: Date.now(), json }, "stuck")).catch(()=>{});
const stVelho = ()=> !ST || !ST.em || Date.now() - new Date(ST.em).getTime() > ST_REFRESH_MS;
const stBRL = v => (v||0).toLocaleString("pt-BR", {style:"currency", currency:"BRL"});
const stCor = a => a >= 7 ? "var(--critical)" : a >= 3 ? "var(--warning)" : "var(--good)";
const stFaixa = a => a >= 8 ? "8+ dias" : a >= 4 ? "4 a 7 dias" : a + (a===1 ? " dia" : " dias");
const ST_FAIXAS = ["1 dia","2 dias","3 dias","4 a 7 dias","8+ dias"];

function stAtualizarSubs(){
  const m = otpSubMap();
  ST.rows.forEach(r=>{ r.sub = m[r.station] || "Outras"; });
}
function stAplicar(json){
  const num = new Set(json.num || []);
  const rows = json.rows.map(l=>{ const o = {}; json.cols.forEach((c,j)=>{ o[c] = num.has(c) ? (+l[j]||0) : json.dic[j][l[j]]; }); return o; });
  rows.forEach(r=>{ if(r.aging < 1) r.aging = 1; });
  ST = { hoje: json.hoje || histHoje(), em: json.atualizadoEm || "", upd: json.dataUpdate || "", rows };
  stAtualizarSubs();
  if(ST_F.sub === "__default__") ST_F.sub = rows.some(r=>r.sub==="CO") ? "CO" : "";
  const box = document.getElementById("st-loading"); if(box) box.innerHTML = "";
  const ct = document.getElementById("st-conteudo"); if(ct) ct.style.display = "";
  if(document.getElementById("sec-stuck").classList.contains("active")) renderStuck();
}
function loadStuck(silencioso){
  const box = document.getElementById("st-loading");
  if(!silencioso && !ST){ box.innerHTML = loaderHtml("Carregando os pacotes stuck…"); document.getElementById("st-conteudo").style.display = "none"; }
  if(ST_PEND) return ST_PEND;
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  ST_PEND = fetchViaIframe(API_URL + sep + "tipo=stuck", 120000).then(json=>{
    if(json && json.erro) throw new Error(json.erro);
    if(!json || !json.cols || !Array.isArray(json.rows)) throw new Error("resposta sem dados — confira se o Stuck.gs e a rota ?tipo=stuck do webapp.gs foram publicados");
    stAplicar(json);
    stCacheSalvar(json);
  }).catch(err=>{
    console.error("Stuck:", err);
    if(ST){ const s = document.getElementById("st-subtitle"); if(s) s.textContent = "— ⚠ não consegui atualizar agora (" + err.message + ")"; return; }
    if(!silencioso || document.getElementById("sec-stuck").classList.contains("active")){
      box.innerHTML = '<div class="empty-state">⚠ Não foi possível carregar os pacotes stuck (' + esc(err.message) + '). <a href="#" id="st-retry">Tentar de novo</a></div>';
      const a = document.getElementById("st-retry"); if(a) a.onclick = ev=>{ ev.preventDefault(); loadStuck(); };
    }
  }).finally(()=>{ ST_PEND = null; });
  return ST_PEND;
}
setTimeout(async ()=>{ const c = await stCacheLer(); if(c && c.json && !ST){ try{ stAplicar(c.json); }catch(e){ console.warn("Stuck cache:", e); } } }, 0);
setInterval(()=>{ if(!document.hidden && !ST_PEND && ST && document.getElementById("sec-stuck").classList.contains("active")) loadStuck(true); }, ST_REFRESH_MS);

function stPassa(r, ignorar){
  return (ignorar==="sub" || !ST_F.sub || r.sub===ST_F.sub)
    && (ignorar==="station" || !ST_F.station || r.station===ST_F.station)
    && (ignorar==="transp" || !ST_F.transp || r.transp===ST_F.transp)
    && (ignorar==="aging" || !ST_F.aging || (+ST_F.aging >= 3 ? r.aging >= +ST_F.aging : r.aging === +ST_F.aging));
}
function stAgrupar(lista, chave){
  const m = new Map();
  lista.forEach(r=>{
    const k = chave(r) || "—";
    const g = m.get(k) || {k, n:0, v:0, maxAg:0, lojas:new Set(), prim:"", r};
    g.n++; g.v += r.valor; g.maxAg = Math.max(g.maxAg, r.aging); g.lojas.add(r.shopId || r.loja);
    if(!g.prim || (r.dataColeta && r.dataColeta < g.prim)) g.prim = r.dataColeta;
    m.set(k, g);
  });
  return [...m.values()];
}
function stBarras(elId, grupos, sel, onClick, vazio){
  const el = document.getElementById(elId); if(!el) return;
  if(!grupos.length){ el.innerHTML = '<div class="empty-state">' + (vazio || "Sem dados nesse filtro.") + '</div>'; return; }
  const max = Math.max(...grupos.map(g=>g.n)) || 1;
  el.innerHTML = grupos.map((g,i)=>{
    const cls = sel && g.label===sel ? "sel" : (sel ? "dim" : "");
    return `<div class="sd-bar-row ${cls}" data-i="${i}">
      <div class="sd-bar-label" title="${esc(g.label)}">${esc(g.label)}</div>
      <div class="sd-bar-track"><div class="sd-bar-fill" style="width:${(g.n/max*100).toFixed(2)}%${g.cor?";background:"+g.cor:""}"></div></div>
      <div class="sd-bar-val">${sdNum(g.n)}</div>
    </div>`;
  }).join("");
  el.querySelectorAll(".sd-bar-row").forEach(row=>{
    const g = grupos[+row.dataset.i];
    row.addEventListener("mousemove", ev=> sdTip(`<div class="t">${esc(g.label)}</div><div class="r">Pacotes <b>${sdNum(g.n)}</b></div><div class="r">Valor <b>${stBRL(g.v)}</b></div>`, ev));
    row.addEventListener("mouseleave", ()=> sdTip(null));
    row.addEventListener("click", ()=>{ sdTip(null); onClick(g); });
  });
}

// ---- mensagem de WhatsApp para o motorista (todas as BRs dele) ----
function stMsgTexto(drvKey){
  const l = ST.rows.filter(r=> (r.driverId || r.motorista)===drvKey)
    .sort((a,b)=> (a.dataColeta+(a.hora||"")).localeCompare(b.dataColeta+(b.hora||"")) || a.codigo.localeCompare(b.codigo));
  if(!l.length) return "";
  const nome = String(l[0].motorista || "").trim();
  const primeiro = nome ? nome.split(/\s+/)[0].charAt(0).toUpperCase() + nome.split(/\s+/)[0].slice(1).toLowerCase() : "";
  const n = l.length;
  const linhas = l.map((r,i)=> `${i+1}. *${r.codigo}* — coletado em ${fmtDiaBR(r.dataColeta)}${r.hora ? " às " + r.hora : ""}${r.loja ? " · " + r.loja : ""}`);
  return `Olá${primeiro ? ", " + primeiro : ""}! Tudo bem?\n\n`
    + `${n === 1 ? "Consta no sistema 1 pacote pendente" : "Constam no sistema " + n + " pacotes pendentes"} no seu nome (${esc_txt(nome)}${l[0].driverId ? " · ID " + l[0].driverId : ""}), `
    + `coletado${n===1?"":"s"} e ainda não ${n===1?"recebido":"recebidos"} na base. Pode procurar no veículo e nos avisar, por favor?\n\n`
    + linhas.join("\n")
    + `\n\nTotal: ${n} ${n===1?"pacote":"pacotes"}. Assim que localizar, responde aqui. Obrigado!`;
}
function esc_txt(s){ return String(s||""); }
function stMsgAbrir(drvKey){
  const texto = stMsgTexto(drvKey); if(!texto) return;
  const r0 = ST.rows.find(r=> (r.driverId || r.motorista)===drvKey) || {};
  const n = ST.rows.filter(r=> (r.driverId || r.motorista)===drvKey).length;
  const fundo = document.createElement("div");
  fundo.className = "wbr-modal-fundo";
  fundo.innerHTML = `<div class="wbr-modal" role="dialog" style="width:min(640px,94vw)">
    <div class="wbr-modal-tit">📱 Mensagem para o motorista</div>
    <div class="wbr-modal-sub">${esc(r0.motorista||"—")}${r0.driverId ? " · ID " + esc(r0.driverId) : ""} · ${n} ${n===1?"BR":"BRs"} · ${esc(r0.transp||"")}</div>
    <textarea style="min-height:280px;font-size:12.5px">${esc(texto)}</textarea>
    <div class="wbr-modal-rodape"><span class="wbr-modal-cont">dá para editar o texto antes de enviar</span><span style="flex:1"></span>
      <button type="button" class="theme-btn st-wa-fechar">Fechar</button>
      <button type="button" class="theme-btn st-wa-copiar">Copiar</button>
      <button type="button" class="theme-btn st-wa-abrir" style="background:#25D366;color:#fff;border-color:transparent">Abrir no WhatsApp</button></div>
  </div>`;
  document.body.appendChild(fundo);
  const ta = fundo.querySelector("textarea"), info = fundo.querySelector(".wbr-modal-cont");
  const fechar = ()=> fundo.remove();
  fundo.addEventListener("click", e=>{ if(e.target === fundo) fechar(); });
  fundo.querySelector(".st-wa-fechar").onclick = fechar;
  fundo.querySelector(".st-wa-copiar").onclick = ()=>{
    const ok = ()=>{ info.textContent = "✓ copiado — é só colar na conversa do motorista"; };
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(ok, ()=>{ ta.select(); document.execCommand("copy"); ok(); });
    else { ta.select(); document.execCommand("copy"); ok(); }
  };
  fundo.querySelector(".st-wa-abrir").onclick = ()=> window.open("https://wa.me/?text=" + encodeURIComponent(ta.value), "_blank", "noopener");
}

function renderStuck(){
  if(!ST) return;
  stAtualizarSubs();
  const $ = id => document.getElementById(id);
  const u = (lista, k) => [...new Set(lista.map(r=>r[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
  const opcoes = (id, valores, atual, vazio) => { $(id).innerHTML = `<option value="">${vazio}</option>` + valores.map(v=>`<option value="${esc(v)}"${v===atual?" selected":""}>${esc(v)}</option>`).join(""); };
  opcoes("st-f-sub", u(ST.rows,"sub"), ST_F.sub, "Todas");
  opcoes("st-f-station", u(ST.rows.filter(r=>stPassa(r,"station")),"station"), ST_F.station, "Todas");
  opcoes("st-f-transp", u(ST.rows.filter(r=>stPassa(r,"transp")),"transp"), ST_F.transp, "Todos");
  $("st-f-aging").value = ST_F.aging;
  const em = ST.em ? new Date(ST.em) : null;
  $("st-subtitle").textContent = "— planilha lida às " + (em ? em.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}) : "—")
    + (ST.upd ? " · base de " + fmtDiaBR(ST.upd) : "");

  const lista = ST.rows.filter(r=>stPassa(r));
  const valor = lista.reduce((t,r)=>t+r.valor,0);
  const ag3 = lista.filter(r=>r.aging>=3), ag7 = lista.filter(r=>r.aging>=7);
  const motoristas = new Set(lista.map(r=>r.driverId || r.motorista)).size;
  renderKpis("st-kpis", [
    {label:"Pacotes stuck", value:sdNum(lista.length), icon:"📦", cls: lista.length ? "crit" : "", sub: sdNum(new Set(lista.map(r=>r.shopId||r.loja)).size) + " lojas · " + sdNum(new Set(lista.map(r=>r.station)).size) + " stations"},
    {label:"Valor dos pacotes", value:stBRL(valor), icon:"💰", sub:"soma do valor_pacote_brl"},
    {label:"Motoristas com stuck", value:sdNum(motoristas), icon:"🚚", sub: motoristas ? (lista.length/motoristas).toFixed(1).replace(".",",") + " pacotes por motorista" : ""},
    {label:"Aging 3+ dias", value:sdNum(ag3.length), icon:"⏳", cls: ag3.length ? "warn" : "", sub: lista.length ? (ag3.length/lista.length*100).toFixed(0) + "% dos pacotes · " + stBRL(ag3.reduce((t,r)=>t+r.valor,0)) : ""},
    {label:"Aging 7+ dias", value:sdNum(ag7.length), icon:"🚨", cls: ag7.length ? "crit" : "", sub: stBRL(ag7.reduce((t,r)=>t+r.valor,0))}
  ]);

  // por faixa de aging (sem o filtro de aging, pra mostrar a distribuição toda)
  const semAging = ST.rows.filter(r=>stPassa(r,"aging"));
  const porFaixa = new Map(stAgrupar(semAging, r=>stFaixa(r.aging)).map(g=>[g.k,g]));
  const faixaSel = !ST_F.aging ? "" : ({"1":"1 dia","2":"2 dias"})[ST_F.aging] || "";
  stBarras("st-chart-aging", ST_FAIXAS.filter(f=>porFaixa.has(f)).map(f=>{ const g = porFaixa.get(f);
    return {label:f, n:g.n, v:g.v, cor: stCor(g.maxAg)}; }), faixaSel,
    g=>{ const v = {"1 dia":"1","2 dias":"2","3 dias":"3","4 a 7 dias":"3","8+ dias":"7"}[g.label]; ST_F.aging = ST_F.aging===v ? "" : v; ST_EXP.drv = ST_EXP.tab = false; renderStuck(); },
    "Nenhum pacote stuck nesse recorte. 🎉");
  const st = stAgrupar(lista, r=>r.station).sort((a,b)=>b.n-a.n).slice(0,15);
  stBarras("st-chart-station", st.map(g=>({label:g.k, n:g.n, v:g.v, cor: stCor(g.maxAg)})), ST_F.station,
    g=>{ ST_F.station = ST_F.station===g.label ? "" : g.label; ST_EXP.drv = ST_EXP.tab = false; renderStuck(); },
    "Nenhum pacote stuck nesse recorte. 🎉");

  // motoristas
  const agBadge = a => `<span class="badge ${a>=7?"critical":a>=3?"warning":"good"}"><span class="ic"></span>${a} ${a===1?"dia":"dias"}</span>`;
  const drv = stAgrupar(lista, r=>r.driverId || r.motorista).sort((a,b)=>b.n-a.n || b.maxAg-a.maxAg);
  $("st-tab-drv").innerHTML = "<thead><tr><th>#</th><th>Motorista</th><th>Driver ID</th><th>Transportador</th><th>Station</th><th>Pacotes</th><th>Lojas</th><th>Valor</th><th>Maior aging</th><th>Coleta mais antiga</th><th>WhatsApp</th></tr></thead><tbody>"
    + ((ST_EXP.drv ? drv : drv.slice(0,ST_LIM)).map((g,i)=>`<tr class="st-drv-row${ST_F.drv===g.k?" sel":""}" data-k="${esc(g.k)}" style="cursor:pointer${ST_F.drv===g.k?";background:#fff4f0":""}" title="Clique para ver só os pacotes deste motorista"><td>${i+1}</td><td><b>${esc(g.r.motorista||"—")}</b></td><td>${esc(g.r.driverId||"—")}</td><td>${esc(g.r.transp||"—")}</td><td>${esc(g.r.station)}</td><td><b style="color:var(--critical)">${sdNum(g.n)}</b></td><td>${sdNum(g.lojas.size)}</td><td>${stBRL(g.v)}</td><td>${agBadge(g.maxAg)}</td><td>${g.prim ? fmtDiaBR(g.prim) : "—"}</td><td><button type="button" class="theme-btn st-wa" data-k="${esc(g.k)}" style="padding:3px 10px;font-size:12px" title="Gerar mensagem com todas as BRs deste motorista">📱 Mensagem</button></td></tr>`).join("")
      || '<tr><td colspan="11"><div class="empty-state">Nenhum pacote stuck nesse recorte. 🎉</div></td></tr>') + "</tbody>";
  $("st-tab-drv").querySelectorAll(".st-wa").forEach(bt=> bt.onclick = e=>{ e.stopPropagation(); stMsgAbrir(bt.dataset.k); });
  const b = $("st-drv-more");
  b.style.display = drv.length > ST_LIM ? "" : "none";
  b.textContent = ST_EXP.drv ? "− Mostrar só os " + ST_LIM + " primeiros" : "+ Ver todos os " + drv.length + " motoristas";
  $("st-tab-drv").querySelectorAll(".st-drv-row").forEach(tr=> tr.onclick = ()=>{
    ST_F.drv = ST_F.drv===tr.dataset.k ? "" : tr.dataset.k; ST_EXP.tab = false; renderStuck();
    if(ST_F.drv) document.getElementById("st-tab-lista").scrollIntoView({behavior:"smooth", block:"start"}); });

  renderStuckLista(lista);
}
function renderStuckLista(lista){
  // filtro de motorista: só na lista de pacotes (cada opção mostra quantos BRs ele tem)
  { const m = new Map(); lista.forEach(r=>{ const k = r.driverId || r.motorista; const o = m.get(k) || {k, nome:r.motorista||k, n:0}; o.n++; m.set(k,o); });
    const l = [...m.values()].sort((a,b)=> b.n-a.n || a.nome.localeCompare(b.nome,"pt-BR"));
    if(ST_F.drv && !m.has(ST_F.drv)) ST_F.drv = "";
    var drvSel = `<select id="st-f-drv" class="st-th-sel" title="Filtrar motorista"><option value="">Motorista ▾ (${l.length})</option>` + l.map(o=>`<option value="${esc(o.k)}"${o.k===ST_F.drv?" selected":""}>${esc(o.nome)} · ${o.n} ${o.n===1?"BR":"BRs"}</option>`).join("") + `</select>`;
    if(ST_F.drv) lista = lista.filter(r=> (r.driverId || r.motorista)===ST_F.drv); }
  const q = ST_F.busca.trim().toLowerCase();
  let l = lista.slice().sort((a,b)=> b.aging-a.aging || (a.dataColeta<b.dataColeta ? -1 : 1));
  if(q) l = l.filter(r=>[r.codigo, r.pedido, r.motorista, r.driverId, r.transp, r.station, r.baseEntrega, r.shopId, r.loja, r.cidade].join(" ").toLowerCase().includes(q));
  document.getElementById("st-lista-total").innerHTML = (ST_F.drv ? `<button type="button" class="theme-btn" id="st-wa-lista" style="padding:3px 10px;font-size:12px;margin-right:10px">📱 Mensagem para o motorista</button>` : "")
    + `<b>${l.length.toLocaleString("pt-BR")}</b> ${l.length===1?"pacote":"pacotes"} · ${stBRL(l.reduce((t,r)=>t+r.valor,0))}`;
  { const bw = document.getElementById("st-wa-lista"); if(bw) bw.onclick = ()=> stMsgAbrir(ST_F.drv); }
  const vis = ST_EXP.tab ? l.slice(0, 3000) : l.slice(0, ST_LIM_TAB);
  const ell = (v, w) => `<td style="max-width:${w}px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(v)}">${esc(v||"—")}</td>`;
  document.getElementById("st-tab-lista").innerHTML =
    "<thead><tr><th>Coleta</th><th>Aging</th><th>Pacote (BR)</th><th>Pedido</th><th style='padding:4px 6px'>" + drvSel + "</th><th>Transportador</th><th>Station</th><th>Base de entrega</th><th>DOP / Shop</th><th>Loja</th><th>Cidade</th><th>Valor</th></tr></thead><tbody>"
    + (vis.map(r=>`<tr><td>${fmtDiaBR(r.dataColeta)}${r.hora ? `<div class="alert-sub">${esc(r.hora)}</div>` : ""}</td><td><b style="color:${stCor(r.aging)}">${r.aging}</b></td><td style="font-size:11px">${esc(r.codigo)}</td><td style="font-size:11px">${esc(r.pedido)}</td>`
      + ell(r.motorista, 180) + `<td>${esc(r.transp||"—")}</td><td>${esc(r.station)}</td>` + ell(r.baseEntrega, 180) + `<td>${esc(r.shopId||"—")}</td>` + ell(r.loja, 180) + `<td>${esc(r.cidade||"—")}</td><td>${stBRL(r.valor)}</td></tr>`).join("")
      || '<tr><td colspan="12"><div class="empty-state">Nenhum pacote stuck nesse recorte. 🎉</div></td></tr>') + "</tbody>";
  const sel = document.getElementById("st-f-drv");
  sel.onchange = e=>{ ST_F.drv = e.target.value; ST_EXP.tab = false; renderStuckLista(ST.rows.filter(r=>stPassa(r))); };
  if(ST_F.drv){ sel.style.borderColor = "var(--accent,#ee4d2d)"; sel.style.color = "var(--accent,#ee4d2d)"; }
  const b = document.getElementById("st-more");
  b.style.display = l.length > ST_LIM_TAB ? "" : "none";
  b.textContent = ST_EXP.tab ? "− Mostrar só os " + ST_LIM_TAB + " primeiros" : "+ Ver todos os " + l.length.toLocaleString("pt-BR") + " pacotes" + (l.length>3000 ? " (até 3.000)" : "");
}
(function(){
  const $ = id => document.getElementById(id);
  if(!$("st-f-sub")) return;
  const re = ()=>{ ST_EXP.drv = ST_EXP.tab = false; renderStuck(); };
  $("st-f-sub").addEventListener("change", e=>{ ST_F.sub = e.target.value; ST_F.station = ""; re(); });
  $("st-f-station").addEventListener("change", e=>{ ST_F.station = e.target.value; re(); });
  $("st-f-transp").addEventListener("change", e=>{ ST_F.transp = e.target.value; re(); });

  $("st-f-aging").addEventListener("change", e=>{ ST_F.aging = e.target.value; re(); });
  $("st-limpar").addEventListener("click", ()=>{ Object.assign(ST_F, {sub:"", station:"", transp:"", drv:"", aging:"", busca:""}); $("st-busca").value = ""; re(); });
  $("st-refresh").addEventListener("click", ()=>{ $("st-subtitle").textContent = "— atualizando…"; loadStuck(true); });
  $("st-drv-more").addEventListener("click", ()=>{ ST_EXP.drv = !ST_EXP.drv; renderStuck(); });
  $("st-more").addEventListener("click", ()=>{ ST_EXP.tab = !ST_EXP.tab; renderStuck(); });
  let t; $("st-busca").addEventListener("input", e=>{ clearTimeout(t); t = setTimeout(()=>{ ST_F.busca = e.target.value; ST_EXP.tab = false; renderStuck(); }, 200); });
})();
// ==================== PLANO DE SÁBADO & FERIADOS (FM) ====================
// ?tipo=planosabado (PlanoSabado.gs) — planilha "NECO - [Planning] Planejamento de
// Coleta - Sábado dd.mm.aaaa", aba "Planejamento Vigente". Uma linha por parada (PUP).
// A planilha é a mesma toda semana, então a aba mostra sempre o plano vigente.
let PS = null, PS_PEND = null;
const PS_F = { sub:"__default__", station:"", tpl:"", veic:"", busca:"", aberta:"" };
let PS_EXP = false;
const PS_LIM = 30, PS_REFRESH_MS = 15 * 60 * 1000;
const psCacheLer = ()=> ldIdb("readonly", st=> st.get("planosab")).catch(()=>null);
const psCacheSalvar = json => ldIdb("readwrite", st=> st.put({ salvoEm: Date.now(), json }, "planosab")).catch(()=>{});
const psVelho = ()=> !PS || !PS.em || Date.now() - new Date(PS.em).getTime() > PS_REFRESH_MS;
const psKm = v => (v||0).toLocaleString("pt-BR",{maximumFractionDigits:1}) + " km";
const psDop = r => /^DOP/i.test(r.pup) || /^DOP/i.test(r.shopId);

function psAplicar(json){
  const num = new Set(json.num || []);
  const rows = json.rows.map(l=>{ const o = {}; json.cols.forEach((c,j)=>{ o[c] = num.has(c) ? (+l[j]||0) : json.dic[j][l[j]]; }); return o; });
  const m = otpSubMap(); rows.forEach(r=>{ r.sub = m[r.station] || "Outras"; });
  PS = { em: json.atualizadoEm || "", plano: json.plano || "", rows };
  if(PS_F.sub === "__default__") PS_F.sub = rows.some(r=>r.sub==="CO") ? "CO" : "";
  const box = document.getElementById("ps-loading"); if(box) box.innerHTML = "";
  const ct = document.getElementById("ps-conteudo"); if(ct) ct.style.display = "";
  if(document.getElementById("sec-planosab").classList.contains("active")) renderPlanoSab();
}
function loadPlanoSab(silencioso){
  const box = document.getElementById("ps-loading");
  if(!silencioso && !PS){ box.innerHTML = loaderHtml("Carregando o plano de sábado…"); document.getElementById("ps-conteudo").style.display = "none"; }
  if(PS_PEND) return PS_PEND;
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  PS_PEND = fetchViaIframe(API_URL + sep + "tipo=planosabado", 120000).then(json=>{
    if(json && json.erro) throw new Error(json.erro);
    if(!json || !json.cols || !Array.isArray(json.rows)) throw new Error("resposta sem dados — confira se o PlanoSabado.gs e a rota ?tipo=planosabado do webapp.gs foram publicados");
    psAplicar(json); psCacheSalvar(json);
  }).catch(err=>{
    console.error("Plano sábado:", err);
    if(PS){ const s = document.getElementById("ps-subtitle"); if(s) s.textContent = "— ⚠ não consegui atualizar agora (" + err.message + ")"; return; }
    box.innerHTML = '<div class="empty-state">⚠ Não foi possível carregar o plano de sábado (' + esc(err.message) + '). <a href="#" id="ps-retry">Tentar de novo</a></div>';
    const a = document.getElementById("ps-retry"); if(a) a.onclick = ev=>{ ev.preventDefault(); loadPlanoSab(); };
  }).finally(()=>{ PS_PEND = null; });
  return PS_PEND;
}
setTimeout(async ()=>{ const c = await psCacheLer(); if(c && c.json && !PS){ try{ psAplicar(c.json); }catch(e){ console.warn("Plano sábado cache:", e); } } }, 0);

function psPassa(r, ignorar){
  return (ignorar==="sub" || !PS_F.sub || r.sub===PS_F.sub)
    && (ignorar==="station" || !PS_F.station || r.station===PS_F.station)
    && (ignorar==="tpl" || !PS_F.tpl || r.tpl===PS_F.tpl)
    && (ignorar==="veic" || !PS_F.veic || r.veiculo===PS_F.veic);
}
function psRotas(lista){
  const m = new Map();
  lista.forEach(r=>{
    const g = m.get(r.rota) || { rota:r.rota, station:r.station, tpl:r.tpl, veiculo:r.veiculo, tag:r.tag, tipoRota:r.tipoRota, paradas:[], pac:0, km:0, eta:"", etd:"", dops:0, sellers:0 };
    g.paradas.push(r); g.pac += r.pacotes; g.km += r.km;
    if(r.eta && (!g.eta || r.eta < g.eta)) g.eta = r.eta;
    if(r.etd && (!g.etd || r.etd > g.etd)) g.etd = r.etd;
    if(psDop(r)) g.dops++; else g.sellers++;
    m.set(r.rota, g);
  });
  const l = [...m.values()];
  l.forEach(g=> g.paradas.sort((a,b)=> a.seq-b.seq));
  return l;
}
function renderPlanoSab(){
  if(!PS) return;
  const $ = id => document.getElementById(id);
  const u = (lista, k) => [...new Set(lista.map(r=>r[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
  const opcoes = (id, valores, atual, vazio) => { $(id).innerHTML = `<option value="">${vazio}</option>` + valores.map(v=>`<option value="${esc(v)}"${v===atual?" selected":""}>${esc(v)}</option>`).join(""); };
  opcoes("ps-f-sub", u(PS.rows,"sub"), PS_F.sub, "Todas");
  opcoes("ps-f-station", u(PS.rows.filter(r=>psPassa(r,"station")),"station"), PS_F.station, "Todas");
  opcoes("ps-f-tpl", u(PS.rows.filter(r=>psPassa(r,"tpl")),"tpl"), PS_F.tpl, "Todos");
  opcoes("ps-f-veic", u(PS.rows.filter(r=>psPassa(r,"veic")),"veiculo"), PS_F.veic, "Todos");
  const em = PS.em ? new Date(PS.em) : null;
  const dataPlano = (/(\d{2}[.\/]\d{2}[.\/]\d{4})/.exec(PS.plano) || [])[1];
  $("ps-subtitle").textContent = "— " + (dataPlano ? "plano de " + dataPlano.replace(/\./g,"/") : esc(PS.plano)) + " · lido às " + (em ? em.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}) : "—");

  // vigência do plano: data que vem no nome da planilha ("... Sábado 21.11.2026")
  { const m = /(\d{2})[.\/](\d{2})[.\/](\d{4})/.exec(PS.plano), el = $("ps-vigencia");
    if(m){
      const iso = m[3] + "-" + m[2] + "-" + m[1];
      const hojeIso = new Date(Date.now() - 3*3600*1000).toISOString().slice(0,10);
      const dias = Math.round((new Date(iso + "T12:00:00Z") - new Date(hojeIso + "T12:00:00Z")) / 86400000);
      const tipo = /feriado/i.test(PS.plano) ? "Feriado" : (wbrDow(iso) === 6 ? "Sábado" : wbrDiaSemana(iso));
      const tags = [...new Set(PS.rows.map(r=>r.tag).filter(Boolean))].join(" · ");
      const st = dias > 1 ? {txt:"faltam " + dias + " dias", cor:"var(--good,#1a8f4c)", bg:"#eefaf2"}
              : dias === 1 ? {txt:"é amanhã", cor:"#b26a00", bg:"#fff6e5"}
              : dias === 0 ? {txt:"vigente hoje", cor:"#b23a1d", bg:"#fff4f0"}
              : {txt:"⚠ esse sábado já passou — o plano novo ainda não foi publicado na planilha", cor:"var(--critical,#c62828)", bg:"#fdecec"};
      el.innerHTML = `<div class="card" style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-bottom:14px;padding:14px 18px;border-left:4px solid ${st.cor};background:${st.bg}">
        <div style="font-size:26px">🗓</div>
        <div><div style="font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--text-secondary)">Vigência do plano</div>
          <div style="font-size:20px;font-weight:700">${tipo} · ${fmtDiaBR(iso)}/${m[3]}</div></div>
        <div style="font-weight:600;color:${st.cor}">${st.txt}</div>
        <div style="flex:1"></div>
        <div style="font-size:12px;color:var(--text-secondary);text-align:right">${tags ? "TAG: " + esc(tags) + "<br>" : ""}planilha: ${esc(PS.plano)}</div>
      </div>`;
    } else el.innerHTML = "";
  }
  const lista = PS.rows.filter(r=>psPassa(r));
  const rotas = psRotas(lista);
  const pac = lista.reduce((t,r)=>t+r.pacotes,0), km = rotas.reduce((t,g)=>t+g.km,0);
  const dops = lista.filter(psDop).length;
  const etas = lista.map(r=>r.eta).filter(Boolean).sort(), etds = lista.map(r=>r.etd).filter(Boolean).sort();
  renderKpis("ps-kpis", [
    {label:"Rotas planejadas", value:sdNum(rotas.length), icon:"🚚", sub: sdNum(new Set(lista.map(r=>r.station)).size) + " stations · " + sdNum(new Set(lista.map(r=>r.tpl)).size) + " 3PLs"},
    {label:"Paradas (PUPs)", value:sdNum(lista.length), icon:"📍", sub: sdNum(dops) + " DOPs · " + sdNum(lista.length-dops) + " sellers"},
    {label:"Média de paradas por rota", value: rotas.length ? (lista.length/rotas.length).toFixed(1).replace(".",",") : "—", icon:"🔁", sub: rotas.length ? "maior rota: " + Math.max(...rotas.map(g=>g.paradas.length)) + " paradas" : ""},
    {label:"Pacotes previstos", value:sdNum(pac), icon:"📦", sub: rotas.length ? sdNum(Math.round(pac/rotas.length)) + " por rota" : ""},
    {label:"Janela da operação", value: etas.length ? etas[0] + " – " + etds[etds.length-1] : "—", icon:"🕘", sub: psKm(km) + " planejados"}
  ]);

  const barras = (elId, chave, sel, onClick) => {
    const g = new Map(); rotas.forEach(r=>{ const k = r[chave] || "—"; const o = g.get(k) || {label:k, n:0, p:0}; o.n++; o.p += r.paradas.length; g.set(k,o); });
    const l = [...g.values()].sort((a,b)=>b.n-a.n).slice(0,15), max = Math.max(1, ...l.map(o=>o.n));
    const el = $(elId);
    el.innerHTML = l.map((o,i)=>`<div class="sd-bar-row ${sel ? (o.label===sel?"sel":"dim") : ""}" data-i="${i}">
      <div class="sd-bar-label" title="${esc(o.label)}">${esc(o.label)}</div>
      <div class="sd-bar-track"><div class="sd-bar-fill" style="width:${(o.n/max*100).toFixed(2)}%"></div></div>
      <div class="sd-bar-val">${sdNum(o.n)}</div></div>`).join("") || '<div class="empty-state">Nenhuma rota nesse filtro.</div>';
    el.querySelectorAll(".sd-bar-row").forEach(row=>{
      const o = l[+row.dataset.i];
      row.addEventListener("mousemove", ev=> sdTip(`<div class="t">${esc(o.label)}</div><div class="r">Rotas <b>${sdNum(o.n)}</b></div><div class="r">Paradas <b>${sdNum(o.p)}</b></div>`, ev));
      row.addEventListener("mouseleave", ()=> sdTip(null));
      row.addEventListener("click", ()=>{ sdTip(null); onClick(o.label); });
    });
  };
  barras("ps-chart-station", "station", PS_F.station, v=>{ PS_F.station = PS_F.station===v ? "" : v; PS_F.aberta = ""; renderPlanoSab(); });
  barras("ps-chart-veic", "veiculo", PS_F.veic, v=>{ PS_F.veic = PS_F.veic===v ? "" : v; PS_F.aberta = ""; renderPlanoSab(); });

  // tabela de rotas (com busca e paradas abrindo embaixo da rota)
  const q = PS_F.busca.trim().toLowerCase();
  let l = rotas.slice().sort((a,b)=> a.station.localeCompare(b.station) || a.rota.localeCompare(b.rota));
  if(q) l = l.filter(g=> (g.rota + " " + g.station + " " + g.tpl + " " + g.veiculo + " " + g.paradas.map(r=>[r.pup,r.loja,r.bairro,r.cidade,r.endereco].join(" ")).join(" ")).toLowerCase().includes(q));
  const vis = PS_EXP || q ? l : l.slice(0, PS_LIM);
  const curta = r => r.replace(/^.*?_\d{4}_/, "");
  const linhaParadas = g => `<tr class="ps-det"><td colspan="11" style="background:var(--surface-2,#fafafa);padding:8px 12px">
      <table class="data" style="margin:0"><thead><tr><th>Seq.</th><th>PUP</th><th>Loja</th><th>Endereço</th><th>Bairro</th><th>Cidade</th><th>Chegada</th><th>Saída</th><th>Pacotes</th><th>Km</th></tr></thead><tbody>`
      + g.paradas.map(r=>`<tr><td><b>${r.seq||""}</b></td><td>${esc(r.pup)}${psDop(r)?"":' <span class="badge" style="font-size:10px">seller</span>'}</td><td style="max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(r.loja)}">${esc(r.loja||"—")}</td>`
        + `<td style="max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(r.endereco + (r.numero?", "+r.numero:""))}">${esc(r.endereco||"—")}${r.numero?", "+esc(r.numero):""}</td><td>${esc(r.bairro||"—")}</td><td>${esc(r.cidade||"—")}</td><td>${esc(r.eta||"—")}</td><td>${esc(r.etd||"—")}</td><td>${sdNum(r.pacotes)}</td><td>${r.km ? psKm(r.km) : "—"}</td></tr>`).join("")
      + `</tbody></table></td></tr>`;
  $("ps-tab-rotas").innerHTML = "<thead><tr><th></th><th>Rota</th><th>Station</th><th>3PL</th><th>Veículo</th><th>Tipo</th><th>Paradas</th><th>DOPs / Sellers</th><th>Pacotes</th><th>Janela</th><th>Km</th></tr></thead><tbody>"
    + (vis.map(g=>{ const ab = PS_F.aberta===g.rota || (q && l.length <= 3);
        return `<tr class="ps-rota${ab?" sel":""}" data-r="${esc(g.rota)}" style="cursor:pointer${ab?";background:#fff4f0":""}"><td>${ab?"▾":"▸"}</td><td title="${esc(g.rota)}"><b style="white-space:nowrap">${esc(g.rota)}</b></td><td>${esc(g.station)}</td><td>${esc(g.tpl||"—")}</td><td>${esc(g.veiculo||"—")}</td><td>${esc(g.tipoRota||g.tag||"—")}</td>`
        + `<td><b>${g.paradas.length}</b></td><td>${g.dops} / ${g.sellers}</td><td>${sdNum(g.pac)}</td><td>${g.eta||"—"} – ${g.etd||"—"}</td><td>${g.km ? psKm(g.km) : "—"}</td></tr>` + (ab ? linhaParadas(g) : ""); }).join("")
      || '<tr><td colspan="11"><div class="empty-state">Nenhuma rota nesse filtro.</div></td></tr>') + "</tbody>";
  $("ps-tab-rotas").querySelectorAll(".ps-rota").forEach(tr=> tr.onclick = ()=>{ PS_F.aberta = PS_F.aberta===tr.dataset.r ? "" : tr.dataset.r; renderPlanoSab(); });
  const b = $("ps-more");
  b.style.display = !q && l.length > PS_LIM ? "" : "none";
  b.textContent = PS_EXP ? "− Mostrar só as " + PS_LIM + " primeiras" : "+ Ver todas as " + l.length + " rotas";
}
(function(){
  const $ = id => document.getElementById(id);
  if(!$("ps-f-sub")) return;
  const re = ()=>{ PS_F.aberta = ""; PS_EXP = false; renderPlanoSab(); };
  $("ps-f-sub").addEventListener("change", e=>{ PS_F.sub = e.target.value; PS_F.station = ""; re(); });
  $("ps-f-station").addEventListener("change", e=>{ PS_F.station = e.target.value; re(); });
  $("ps-f-tpl").addEventListener("change", e=>{ PS_F.tpl = e.target.value; re(); });
  $("ps-f-veic").addEventListener("change", e=>{ PS_F.veic = e.target.value; re(); });
  $("ps-limpar").addEventListener("click", ()=>{ Object.assign(PS_F, {sub:"", station:"", tpl:"", veic:"", busca:"", aberta:""}); $("ps-busca").value = ""; re(); });
  $("ps-refresh").addEventListener("click", ()=>{ $("ps-subtitle").textContent = "— atualizando…"; loadPlanoSab(true); });
  $("ps-more").addEventListener("click", ()=>{ PS_EXP = !PS_EXP; renderPlanoSab(); });
  let t; $("ps-busca").addEventListener("input", e=>{ clearTimeout(t); t = setTimeout(()=>{ PS_F.busca = e.target.value; renderPlanoSab(); }, 200); });
})();

// ==================== LOSSES (SVP) ====================
// ?tipo=losses (Losses.gs) — planilha "Check Losses", aba "O que foi baixado",
// gravada em histórico na aba HIST_LOSSES (Projeto de acompanhamento).
// Uma linha por pacote perdido: data, DOP, analista, coordenador, sub-regional,
// regional (de/para da CRM), canal e valor (COGS).
let LS = null, LS_PEND = null;
const LS_F = { per:"d30", ini:"", fim:"", reg:"__default__", sub:"__default__", coord:"", analista:"", canal:"", dop:"", busca:"" };
const LS_EXP = { analista:false, dop:false, tab:false };
const LS_REFRESH_MS = 30 * 60 * 1000, LS_LIM = 15, LS_LIM_TAB = 100;
const lsCacheLer = ()=> ldIdb("readonly", st=> st.get("losses")).catch(()=>null);
const lsCacheSalvar = json => ldIdb("readwrite", st=> st.put({ salvoEm: Date.now(), json }, "losses")).catch(()=>{});
const lsVelho = ()=> !LS || !LS.em || Date.now() - new Date(LS.em).getTime() > LS_REFRESH_MS;
const lsBRL = v => (v||0).toLocaleString("pt-BR", {style:"currency", currency:"BRL"});
const lsAdd = (iso, n)=>{ const p = iso.split("-"); return new Date(Date.UTC(+p[0], +p[1]-1, +p[2]+n)).toISOString().slice(0,10); };
const lsDow = iso => new Date(iso + "T12:00:00Z").getUTCDay();

// A data dos losses pode chegar em formatos diferentes: as linhas antigas vêm
// como texto "2026-11-09", mas as novas (semana 47 em diante) estavam chegando
// como data do Sheets convertida em texto ("Wed Nov 18 2026 00:00:00 GMT-0300
// (Brasilia Standard Time)"). Essas ficavam fora de qualquer filtro de período
// e quebravam a "última perda registrada". Aqui tudo vira AAAA-MM-DD.
function lsDataIso(v){
  if(v == null || v === "") return "";
  if(v instanceof Date) return isNaN(v) ? "" : v.getFullYear() + "-" + String(v.getMonth()+1).padStart(2,"0") + "-" + String(v.getDate()).padStart(2,"0");
  const s = String(v).trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if(m) return m[1] + "-" + m[2].padStart(2,"0") + "-" + m[3].padStart(2,"0");
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);            // 18/11/2026
  if(m) return m[3] + "-" + m[2].padStart(2,"0") + "-" + m[1].padStart(2,"0");
  m = s.match(/^[A-Za-z]{3} ([A-Za-z]{3}) (\d{1,2}) (\d{4})/); // Wed Nov 18 2026 ...
  if(m){
    const mes = ["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"].indexOf(m[1].toLowerCase());
    if(mes >= 0) return m[3] + "-" + String(mes+1).padStart(2,"0") + "-" + m[2].padStart(2,"0");
  }
  const d = new Date(s);
  return isNaN(d) ? "" : lsDataIso(d);
}
function lsAplicar(json){
  const num = new Set(json.num || []);
  const rows = json.rows.map(l=>{ const o = {}; json.cols.forEach((c,j)=>{ o[c] = num.has(c) ? (+l[j]||0) : json.dic[j][l[j]]; }); return o; })
    .map(r=>{ r.data = lsDataIso(r.data); return r; })
    .filter(r=>r.data);
  // só existem Regional 1 a 4: "4" / "regional 4" / "REG 4" viram "Regional 4"; qualquer outro valor
  // da coluna (ex.: 910, BIGs, Maturação) fica como "Outros" e não aparece no filtro de Regional
  const regNorm = v => { const t = String(v == null ? "" : v).trim(), m = t.match(/^(?:reg(?:ional)?\s*)?([1-4])$/i); return m ? "Regional " + m[1] : (t ? "Outros" : "Sem regional"); };
  rows.forEach(r=>{ r.regional = regNorm(r.regional); r.sub = r.sub || "—"; r.analista = r.analista || "Sem analista"; });
  LS = { hoje: json.hoje || histHoje(), em: json.atualizadoEm || "", rows,
         ult: rows.reduce((m,r)=> r.data > m ? r.data : m, "") };
  if(LS_F.reg === "__default__") LS_F.reg = rows.some(r=>r.regional==="Regional 4") ? "Regional 4" : "";
  if(LS_F.sub === "__default__") LS_F.sub = rows.some(r=>r.sub==="CO" && (!LS_F.reg || r.regional===LS_F.reg)) ? "CO" : "";
  lsAplicarPeriodo();
  const box = document.getElementById("ls-loading"); if(box) box.innerHTML = "";
  const ct = document.getElementById("ls-conteudo"); if(ct) ct.style.display = "";
  if(document.getElementById("sec-losses").classList.contains("active")) renderLosses();
}
function loadLosses(silencioso){
  const box = document.getElementById("ls-loading");
  if(!silencioso && !LS){ box.innerHTML = loaderHtml("Carregando os pacotes perdidos…"); document.getElementById("ls-conteudo").style.display = "none"; }
  if(LS_PEND) return LS_PEND;
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  LS_PEND = fetchViaIframe(API_URL + sep + "tipo=losses" + (silencioso==="forcar" ? "&forcar=1" : ""), 180000).then(json=>{
    if(json && json.erro) throw new Error(json.erro);
    if(!json || !json.cols || !Array.isArray(json.rows)) throw new Error("resposta sem dados — confira se o Losses.gs e a rota ?tipo=losses do webapp.gs foram publicados");
    lsAplicar(json);
    lsCacheSalvar(json);
  }).catch(err=>{
    console.error("Losses:", err);
    if(LS){ const s = document.getElementById("ls-subtitle"); if(s) s.textContent = "— ⚠ não consegui atualizar agora (" + err.message + ")"; return; }
    if(!silencioso || document.getElementById("sec-losses").classList.contains("active")){
      box.innerHTML = '<div class="empty-state">⚠ Não foi possível carregar os losses (' + esc(err.message) + '). <a href="#" id="ls-retry">Tentar de novo</a></div>';
      const a = document.getElementById("ls-retry"); if(a) a.onclick = ev=>{ ev.preventDefault(); loadLosses(); };
    }
  }).finally(()=>{ LS_PEND = null; });
  return LS_PEND;
}
setTimeout(async ()=>{ const c = await lsCacheLer(); if(c && c.json && !LS){ try{ lsAplicar(c.json); }catch(e){ console.warn("Losses cache:", e); } } }, 0);

// período rápido → preenche De/Até. "Semana" = segunda a domingo.
function lsAplicarPeriodo(){
  if(!LS || LS_F.per === "custom") return;
  const h = LS.hoje, seg = lsAdd(h, -((lsDow(h)+6)%7));
  const P = {
    semana: [seg, h],
    semant: [lsAdd(seg,-7), lsAdd(seg,-1)],
    d7:     [lsAdd(h,-6), h],
    d30:    [lsAdd(h,-29), h],
    mes:    [h.slice(0,8) + "01", h],
    tudo:   ["", ""]
  }[LS_F.per] || ["", ""];
  LS_F.ini = P[0]; LS_F.fim = P[1];
}
function lsPassa(r, ignorar){
  return (!LS_F.ini || r.data >= LS_F.ini) && (!LS_F.fim || r.data <= LS_F.fim)
    && (ignorar==="reg" || !LS_F.reg || r.regional===LS_F.reg)
    && (ignorar==="sub" || !LS_F.sub || r.sub===LS_F.sub)
    && (ignorar==="coord" || !LS_F.coord || r.coord===LS_F.coord)
    && (ignorar==="analista" || !LS_F.analista || r.analista===LS_F.analista)
    && (ignorar==="canal" || !LS_F.canal || r.canal===LS_F.canal)
    && (ignorar==="dop" || lsDopOk(r));
}
// busca por DOP: aceita o código (ou parte dele) ou o nome da agência; vários separados por vírgula
function lsDopOk(r){
  const q = (LS_F.dop || "").trim().toLowerCase();
  if(!q) return true;
  const alvo = (String(r.dop||"") + " " + String(r.nome||"")).toLowerCase();
  return q.split(/[,;]+/).map(t=>t.trim()).filter(Boolean).some(t=> alvo.includes(t));
}
function lsAgrupar(lista, chave){
  const m = new Map();
  lista.forEach(r=>{
    const k = chave(r) || "—";
    const g = m.get(k) || {k, n:0, v:0, dops:new Set(), canais:{}, ult:"", prim:"", r};
    g.n++; g.v += r.cogs; g.dops.add(r.dop); g.canais[r.canal] = (g.canais[r.canal]||0) + 1;
    if(r.data > g.ult) g.ult = r.data; if(!g.prim || r.data < g.prim) g.prim = r.data;
    m.set(k, g);
  });
  return [...m.values()];
}
function lsBarras(elId, grupos, sel, onClick, vazio){
  const el = document.getElementById(elId); if(!el) return;
  if(!grupos.length){ el.innerHTML = '<div class="empty-state">' + (vazio || "Nenhum pacote perdido nesse recorte. 🎉") + '</div>'; return; }
  const max = Math.max(...grupos.map(g=>g.n)) || 1;
  el.innerHTML = grupos.map((g,i)=>{
    const cls = sel && g.label===sel ? "sel" : (sel ? "dim" : "");
    return `<div class="sd-bar-row ${cls}" data-i="${i}" ${onClick?"":'style="cursor:default"'}>
      <div class="sd-bar-label" title="${esc(g.label)}">${esc(g.label)}</div>
      <div class="sd-bar-track"><div class="sd-bar-fill" style="width:${(g.n/max*100).toFixed(2)}%;background:var(--critical)"></div></div>
      <div class="sd-bar-val">${sdNum(g.n)}</div>
    </div>`;
  }).join("");
  el.querySelectorAll(".sd-bar-row").forEach(row=>{
    const g = grupos[+row.dataset.i];
    row.addEventListener("mousemove", ev=> sdTip(`<div class="t">${esc(g.label)}</div><div class="r">Pacotes perdidos <b>${sdNum(g.n)}</b></div><div class="r">Valor (COGS) <b>${lsBRL(g.v)}</b></div><div class="r">DOPs <b>${sdNum(g.dops.size)}</b></div>`, ev));
    row.addEventListener("mouseleave", ()=> sdTip(null));
    if(onClick) row.addEventListener("click", ()=>{ sdTip(null); onClick(g.label); });
  });
}
const lsCanais = g => ["FORWARD","RR","BSC"].map(c=> g.canais[c] ? `<span class="badge neutral" style="margin-right:3px">${c==="FORWARD"?"FWD":c} ${g.canais[c]}</span>` : "").join("") || "—";

function lsFiltrados(){ return LS.rows.filter(r=>lsPassa(r)); }
function renderLosses(){
  if(!LS) return;
  const $ = id => document.getElementById(id);
  const u = (lista, k) => [...new Set(lista.map(r=>r[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
  const opcoes = (id, valores, atual, vazio) => { $(id).innerHTML = `<option value="">${vazio}</option>` + valores.map(v=>`<option value="${esc(v)}"${v===atual?" selected":""}>${esc(v)}</option>`).join(""); };
  opcoes("ls-f-reg", u(LS.rows,"regional").filter(v => /^Regional [1-4]$/.test(v)), LS_F.reg, "Todas");
  opcoes("ls-f-sub", u(LS.rows.filter(r=>lsPassa(r,"sub")),"sub"), LS_F.sub, "Todas");
  opcoes("ls-f-coord", u(LS.rows.filter(r=>lsPassa(r,"coord")),"coord"), LS_F.coord, "Todos");
  opcoes("ls-f-analista", u(LS.rows.filter(r=>lsPassa(r,"analista")),"analista"), LS_F.analista, "Todos");
  opcoes("ls-f-canal", u(LS.rows.filter(r=>lsPassa(r,"canal")),"canal"), LS_F.canal, "Todos");
  { const m = new Map(); LS.rows.filter(r=>lsPassa(r,"dop")).forEach(r=>{ if(r.dop && !m.has(r.dop)) m.set(r.dop, r.nome||""); });
    $("ls-dop-lista").innerHTML = [...m].sort((a,b)=>String(a[0]).localeCompare(String(b[0]),"pt-BR")).map(([d,n])=>`<option value="${esc(d)}">${esc(n)}</option>`).join("");
    if(document.activeElement !== $("ls-f-dop")) $("ls-f-dop").value = LS_F.dop; }
  $("ls-f-per").value = LS_F.per; $("ls-f-ini").value = LS_F.ini; $("ls-f-fim").value = LS_F.fim;
  const em = LS.em ? new Date(LS.em) : null;
  $("ls-subtitle").textContent = "— última perda registrada: " + (LS.ult ? fmtDiaBR(LS.ult) + "/" + LS.ult.slice(0,4) : "—")
    + " · lido às " + (em ? em.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}) : "—");

  const lista = lsFiltrados();
  const totV = lista.reduce((t,r)=>t+r.cogs,0);
  const dias = new Set(lista.map(r=>r.data)).size;
  const porCanal = c => lista.filter(r=>r.canal===c).length;
  renderKpis("ls-kpis", [
    {label:"Pacotes perdidos", value:sdNum(lista.length), icon:"📦", cls: lista.length?"crit":"", sub: (LS_F.ini||LS_F.fim) ? (LS_F.ini?fmtDiaBR(LS_F.ini):"início") + " a " + (LS_F.fim?fmtDiaBR(LS_F.fim):"hoje") : "todo o histórico"},
    {label:"Valor perdido (COGS)", value:lsBRL(totV), icon:"💸", sub: lista.length ? "média " + lsBRL(totV/lista.length) + " por pacote" : ""},
    {label:"DOPs com perda", value:sdNum(new Set(lista.map(r=>r.dop)).size), icon:"🏪", sub: sdNum(new Set(lista.map(r=>r.analista)).size) + " analistas"},
    {label:"Média por dia", value: dias ? (lista.length/dias).toFixed(1).replace(".",",") : "—", icon:"📅", sub: sdNum(dias) + " dias com perda"},
    {label:"Por canal", value:sdNum(porCanal("FORWARD")) + " FWD", icon:"🔀", sub: sdNum(porCanal("RR")) + " RR · " + sdNum(porCanal("BSC")) + " BSC"}
  ]);

  // por dia (mais recente em cima; até 31 dias)
  const pd = lsAgrupar(lista, r=>r.data).sort((a,b)=> a.k < b.k ? 1 : -1).slice(0, 31);
  lsBarras("ls-chart-dia", pd.map(g=>Object.assign(g, {label: fmtDiaBR(g.k) + " " + HIST_DIAS_SEMANA[lsDow(g.k)]})), "", null);
  // por sub-regional
  const ps = lsAgrupar(LS.rows.filter(r=>lsPassa(r,"sub")), r=>r.sub).sort((a,b)=>b.n-a.n);
  lsBarras("ls-chart-sub", ps.map(g=>Object.assign(g, {label:g.k})), LS_F.sub, v=>{ LS_F.sub = LS_F.sub===v ? "" : v; LS_F.analista = ""; lsRe(); });

  const tab = (id, cab, linhas, vazio) => { $(id).innerHTML = "<thead><tr>" + cab.map(c=>`<th>${c}</th>`).join("") + "</tr></thead><tbody>" + (linhas.join("") || `<tr><td colspan="${cab.length}"><div class="empty-state">${vazio}</div></td></tr>`) + "</tbody>"; };
  const mais = (id, n, lim, aberto, txt) => { const b = $(id); b.style.display = n > lim ? "" : "none"; b.textContent = aberto ? "− Mostrar só os " + lim + " primeiros" : "+ Ver todos os " + n + " " + txt; };

  const an = lsAgrupar(lista, r=>r.analista).sort((a,b)=>b.n-a.n || b.v-a.v);
  tab("ls-tab-analista", ["#","Analista","Sub-regional","Regional","Coordenador","Pacotes","Valor","DOPs","Canais","Primeira perda","Última perda"],
    (LS_EXP.analista ? an : an.slice(0,LS_LIM)).map((g,i)=>`<tr data-an="${esc(g.k)}" style="cursor:pointer" class="${LS_F.analista===g.k?"sel":""}"><td>${i+1}</td><td><b>${esc(g.k)}</b></td><td>${esc(g.r.sub)}</td><td>${esc(g.r.regional)}</td><td>${esc(g.r.coord||"—")}</td>`
      + `<td><b style="color:var(--critical)">${sdNum(g.n)}</b></td><td>${lsBRL(g.v)}</td><td>${sdNum(g.dops.size)}</td><td>${lsCanais(g)}</td><td>${fmtDiaBR(g.prim)}</td><td>${fmtDiaBR(g.ult)}</td></tr>`),
    "Nenhum pacote perdido nesse recorte. 🎉");
  $("ls-tab-analista").querySelectorAll("tr[data-an]").forEach(tr=> tr.addEventListener("click", ()=>{ const a = tr.dataset.an; LS_F.analista = LS_F.analista===a ? "" : a; lsRe(); }));
  mais("ls-analista-more", an.length, LS_LIM, LS_EXP.analista, "analistas");

  const dp = lsAgrupar(lista, r=>r.dop).sort((a,b)=>b.n-a.n || b.v-a.v);
  tab("ls-tab-dop", ["#","DOP","Agência","Cidade","Station","Analista","Sub","Pacotes","Valor","Canais","Última perda"],
    (LS_EXP.dop ? dp : dp.slice(0,LS_LIM)).map((g,i)=>`<tr><td>${i+1}</td><td><b>${esc(g.k)}</b></td><td>${esc(g.r.nome||"—")}</td><td>${esc(g.r.cidade||"—")}</td><td>${esc(g.r.station||"—")}</td><td>${esc(g.r.analista)}</td><td>${esc(g.r.sub)}</td>`
      + `<td><b style="color:var(--critical)">${sdNum(g.n)}</b></td><td>${lsBRL(g.v)}</td><td>${lsCanais(g)}</td><td>${fmtDiaBR(g.ult)}</td></tr>`),
    "Nenhum pacote perdido nesse recorte. 🎉");
  mais("ls-dop-more", dp.length, LS_LIM, LS_EXP.dop, "DOPs");

  renderLsLista(lista);
}
function lsListaBuscada(lista){
  const q = LS_F.busca.trim().toLowerCase();
  let l = lista.slice().sort((a,b)=> a.data<b.data ? 1 : a.data>b.data ? -1 : b.cogs-a.cogs);
  if(q) l = l.filter(r=>[r.id, r.dop, r.nome, r.cidade, r.station, r.analista, r.coord, r.sub, r.canal].join(" ").toLowerCase().includes(q));
  return l;
}
function renderLsLista(lista){
  const l = lsListaBuscada(lista);
  document.getElementById("ls-lista-total").innerHTML = `<b>${l.length.toLocaleString("pt-BR")}</b> ${l.length===1?"pacote":"pacotes"} · <b>${lsBRL(l.reduce((t,r)=>t+r.cogs,0))}</b>`;
  const vis = LS_EXP.tab ? l.slice(0, 5000) : l.slice(0, LS_LIM_TAB);
  document.getElementById("ls-tab-lista").innerHTML =
    "<thead><tr><th>Data</th><th>Sem.</th><th>Pacote</th><th>DOP</th><th>Agência</th><th>Cidade</th><th>Analista</th><th>Sub</th><th>Regional</th><th>Canal</th><th>Massivo</th><th>Valor</th><th>Aging</th><th>Último movimento</th></tr></thead><tbody>"
    + (vis.map(r=>`<tr><td>${fmtDiaBR(r.data)}/${r.data.slice(2,4)}</td><td>${r.semana||"—"}</td><td style="font-size:11px"><b>${esc(r.id)}</b></td><td>${esc(r.dop)}</td>`
      + `<td style="max-width:180px;overflow:hidden;text-overflow:ellipsis" title="${esc(r.nome)}">${esc(r.nome||"—")}</td><td>${esc(r.cidade||"—")}</td><td>${esc(r.analista)}</td><td>${esc(r.sub)}</td><td>${esc(r.regional)}</td>`
      + `<td>${esc(r.canal||"—")}</td><td>${esc(r.massivo||"—")}</td><td>${lsBRL(r.cogs)}</td><td>${r.aging ? r.aging + "d" : "—"}</td><td style="font-size:11px">${esc(r.ultMov||"—")}</td></tr>`).join("")
      || '<tr><td colspan="14"><div class="empty-state">Nenhum pacote perdido nesse recorte. 🎉</div></td></tr>') + "</tbody>";
  const b = document.getElementById("ls-more");
  b.style.display = l.length > LS_LIM_TAB ? "" : "none";
  b.textContent = LS_EXP.tab ? "− Mostrar só os " + LS_LIM_TAB + " primeiros" : "+ Ver todos os " + l.length.toLocaleString("pt-BR") + " pacotes" + (l.length>5000 ? " (até 5.000 — use o CSV para o resto)" : "");
}
function lsBaixarCsv(){
  if(!LS) return;
  const l = lsListaBuscada(lsFiltrados());
  const cab = ["data","semana","shipment_id","dop","agencia","cidade","station","analista","coordenador","sub_regional","regional","canal","massivo","valor_cogs","aging","ultimo_movimento","projeto"];
  const q = v => { const s = String(v==null?"":v); return /[;"\n]/.test(s) ? '"' + s.replace(/"/g,'""') + '"' : s; };
  const linhas = l.map(r=>[r.data, r.semana, r.id, r.dop, r.nome, r.cidade, r.station, r.analista, r.coord, r.sub, r.regional, r.canal, r.massivo, String(r.cogs).replace(".",","), r.aging, r.ultMov, r.projeto].map(q).join(";"));
  const blob = new Blob(["﻿" + cab.join(";") + "\n" + linhas.join("\n")], {type:"text/csv;charset=utf-8"});
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
  a.download = "losses_" + (LS_F.ini||"inicio") + "_a_" + (LS_F.fim||LS.hoje) + ".csv";
  document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function lsRe(){ LS_EXP.analista = LS_EXP.dop = LS_EXP.tab = false; renderLosses(); }
(function(){
  const $ = id => document.getElementById(id);
  if(!$("ls-f-per")) return;
  $("ls-f-per").addEventListener("change", e=>{ LS_F.per = e.target.value; lsAplicarPeriodo(); lsRe(); });
  $("ls-f-ini").addEventListener("change", e=>{ LS_F.ini = e.target.value; LS_F.per = "custom"; lsRe(); });
  $("ls-f-fim").addEventListener("change", e=>{ LS_F.fim = e.target.value; LS_F.per = "custom"; lsRe(); });
  $("ls-f-reg").addEventListener("change", e=>{ LS_F.reg = e.target.value; LS_F.sub = LS_F.coord = LS_F.analista = ""; lsRe(); });
  $("ls-f-sub").addEventListener("change", e=>{ LS_F.sub = e.target.value; LS_F.analista = ""; lsRe(); });
  $("ls-f-coord").addEventListener("change", e=>{ LS_F.coord = e.target.value; LS_F.analista = ""; lsRe(); });
  $("ls-f-analista").addEventListener("change", e=>{ LS_F.analista = e.target.value; lsRe(); });
  $("ls-f-canal").addEventListener("change", e=>{ LS_F.canal = e.target.value; lsRe(); });
  $("ls-limpar").addEventListener("click", ()=>{ Object.assign(LS_F, {per:"d30", reg:"", sub:"", coord:"", analista:"", canal:"", dop:"", busca:""}); $("ls-busca").value = ""; $("ls-f-dop").value = ""; lsAplicarPeriodo(); lsRe(); });
  $("ls-refresh").addEventListener("click", ()=>{ $("ls-subtitle").textContent = "— atualizando…"; loadLosses("forcar"); });
  $("ls-analista-more").addEventListener("click", ()=>{ LS_EXP.analista = !LS_EXP.analista; renderLosses(); });
  $("ls-dop-more").addEventListener("click", ()=>{ LS_EXP.dop = !LS_EXP.dop; renderLosses(); });
  $("ls-more").addEventListener("click", ()=>{ LS_EXP.tab = !LS_EXP.tab; renderLosses(); });
  $("ls-csv").addEventListener("click", lsBaixarCsv);
  let td; $("ls-f-dop").addEventListener("input", e=>{ clearTimeout(td); td = setTimeout(()=>{ LS_F.dop = e.target.value; lsRe(); }, 300); });
  let t; $("ls-busca").addEventListener("input", e=>{ clearTimeout(t); t = setTimeout(()=>{ LS_F.busca = e.target.value; LS_EXP.tab = false; renderLsLista(lsFiltrados()); }, 200); });
})();
// ==================== BACKLOG SELLER & PUDO ====================
// ?tipo=backlogloja (BacklogLoja.gs) — planilha "backlog_regional4", aba "backlog overall".
// Foto atual por loja (Seller e PUDO). Filtros próprios.
let BL_ROWS = [], BL_LOADED = false, BL_PEND = null, BL_META = {};
// Histórico: o Apps Script (BacklogLojaHistorico.gs) salva uma foto por dia.
// ?tipo=backlogloja → ao vivo; ?tipo=backlogloja&data=yyyy-MM-dd → foto salva.
let BL_DATA = "", BL_DIAS = [];
const BL_FOTOS = {};   // fotos já baixadas nesta visita (não busca de novo)
const BL_F = { sub:"", station:"", canal:"", mpu:"", seg:"todas", ordem:"total", busca:"" };
const BL_EXP = { station:false, lojas:false };
const BL_LIM_ST = 15, BL_LIM = 50;
function loadBacklogLoja(silencioso){
  const box = document.getElementById("bl-loading");
  if(!silencioso && !BL_LOADED){ box.innerHTML = loaderHtml("Carregando backlog de sellers e PUDOs…"); document.getElementById("bl-conteudo").style.display = "none"; }
  if(BL_PEND) return BL_PEND;
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  const dataPedida = BL_DATA;
  const promessa = (dataPedida && BL_FOTOS[dataPedida]) ? Promise.resolve(BL_FOTOS[dataPedida])
    : fetchViaIframe(API_URL + sep + "tipo=backlogloja" + (dataPedida ? "&data=" + encodeURIComponent(dataPedida) : ""), 120000);
  BL_PEND = promessa.then(json=>{
    if(json && json.erro) throw new Error(json.erro);
    if(dataPedida) BL_FOTOS[dataPedida] = json;
    if(Array.isArray(json && json.dias)) BL_DIAS = json.dias.slice().sort().reverse();
    if(!json || !json.cols || !Array.isArray(json.rows)) throw new Error("resposta sem dados — confira se o BacklogLoja.gs e a rota ?tipo=backlogloja do webapp.gs foram publicados");
    const num = new Set(json.num || []);
    BL_ROWS = json.rows.map(l=>{ const o = {}; json.cols.forEach((c,j)=>{ o[c] = num.has(c) ? (+l[j]||0) : json.dic[j][l[j]]; }); return o; });
    BL_META = { planilha: json.atualizadoPlanilha || "", em: json.atualizadoEm || "", foto: dataPedida, salvaEm: json.fotoSalvaEm || "" };
    ldGuardarNomes();
    if(LD_LOADED && document.getElementById("sec-loja").classList.contains("active")) renderLoja();
    BL_LOADED = true;
    box.innerHTML = "";
    document.getElementById("bl-conteudo").style.display = "";
    if(document.getElementById("sec-backlogloja").classList.contains("active")) renderBacklogLoja();
  }).catch(err=>{
    console.error("Backlog Seller & PUDO:", err);
    if(BL_LOADED){ document.getElementById("bl-subtitle").textContent = "— ⚠ não consegui carregar (" + err.message + ")"; }
    if(!BL_LOADED && document.getElementById("sec-backlogloja").classList.contains("active")){
      box.innerHTML = '<div class="empty-state">⚠ Não foi possível carregar o backlog (' + esc(err.message) + '). <a href="#" id="bl-retry">Tentar de novo</a></div>';
      const a = document.getElementById("bl-retry"); if(a) a.onclick = ev=>{ ev.preventDefault(); loadBacklogLoja(); };
    }
  }).finally(()=>{ BL_PEND = null; });
  return BL_PEND;
}
function blPassa(r, ignorar){
  return (ignorar==="sub" || !BL_F.sub || r.sub===BL_F.sub)
    && (ignorar==="station" || !BL_F.station || r.station===BL_F.station)
    && (ignorar==="canal" || !BL_F.canal || r.canal===BL_F.canal)
    && (ignorar==="mpu" || !BL_F.mpu || (r.mpu||"—")===BL_F.mpu);
}
function blSoma(lista, k){ return lista.reduce((t,r)=>t+(r[k]||0),0); }
function blAgrupar(lista, campo){
  const m = {};
  lista.forEach(r=>{ const k = r[campo] || "—"; const o = m[k] || (m[k] = {label:k, volume:0, d2p:0, lojas:0}); o.volume += r.total; o.d2p += r.d2p; o.lojas++; });
  return Object.values(m).sort((a,b)=>b.volume-a.volume);
}
function blBarras(elId, grupos, sel, onClick){
  const el = document.getElementById(elId); if(!el) return;
  if(!grupos.length){ el.innerHTML = '<div class="empty-state">Sem backlog nesse filtro.</div>'; return; }
  const max = Math.max(...grupos.map(g=>g.volume)) || 1;
  el.innerHTML = grupos.map((g,i)=>{
    const cls = sel && g.label===sel ? "sel" : (sel ? "dim" : "");
    return `<div class="sd-bar-row ${cls}" data-i="${i}" ${onClick?"":'style="cursor:default"'}>
      <div class="sd-bar-label" title="${esc(g.label)}">${esc(g.label)}</div>
      <div class="sd-bar-track"><div class="sd-bar-fill" style="width:${(g.volume/max*100).toFixed(2)}%${g.cor?";background:"+g.cor:""}"></div></div>
      <div class="sd-bar-val">${sdNum(g.volume)}</div>
    </div>`;
  }).join("");
  el.querySelectorAll(".sd-bar-row").forEach(row=>{
    const g = grupos[+row.dataset.i];
    row.addEventListener("mousemove", ev=> sdTip(`<div class="t">${esc(g.label)}</div><div class="r">Backlog <b>${sdNum(g.volume)}</b></div>`
      + (g.d2p!=null ? `<div class="r">D2+ <b>${sdNum(g.d2p)}</b></div>` : "") + (g.lojas ? `<div class="r">Lojas <b>${sdNum(g.lojas)}</b></div>` : ""), ev));
    row.addEventListener("mouseleave", ()=> sdTip(null));
    if(onClick) row.addEventListener("click", ()=>{ sdTip(null); onClick(g.label); });
  });
}
// Coletado (D0) separado por canal (Seller / PUDO), um card para cada canal da
// coluna "canal" da base. Com o filtro Canal escolhido, aparece só o card dele.
// Se a base não tiver canal, volta a mostrar um card só com o total.
function blCardsColeta(lista){
  const n = sdNum, dia = BL_META.foto ? "no dia" : "hoje";
  const canais = [...new Set(lista.map(r=>r.canal).filter(Boolean))]
    .sort((x,y)=> (/seller/i.test(y)-/seller/i.test(x)) || x.localeCompare(y));
  if(!canais.length) return [{label:"Coletado " + dia + " (D0)", value:n(blSoma(lista,"col0")), icon:"🚚", sub: n(blSoma(lista,"trips")) + " viagens concluídas"}];
  return canais.map(c=>{
    const doCanal = lista.filter(r=>r.canal===c);
    return {label:"Coletado " + c + " " + dia + " (D0)", value:n(blSoma(doCanal,"col0")), icon: /pudo/i.test(c) ? "🏬" : "🚚",
      sub: n(blSoma(doCanal,"trips")) + " viagens · " + n(doCanal.filter(r=>r.col0>0).length) + " lojas coletadas",
      title:"Pacotes coletados (D0) nas lojas do canal " + c + ", com os filtros aplicados."};
  });
}
function renderBacklogLoja(){
  if(!BL_LOADED) return;
  const opcoes = (id, valores, atual, vazio) => { document.getElementById(id).innerHTML = `<option value="">${vazio}</option>` + valores.map(v=>`<option value="${esc(v)}"${v===atual?" selected":""}>${esc(v)}</option>`).join(""); };
  opcoes("bl-f-sub", [...new Set(BL_ROWS.map(r=>r.sub).filter(Boolean))].sort(), BL_F.sub, "Todas");
  opcoes("bl-f-station", [...new Set(BL_ROWS.filter(r=>blPassa(r,"station")).map(r=>r.station).filter(Boolean))].sort(), BL_F.station, "Todas");
  opcoes("bl-f-canal", [...new Set(BL_ROWS.map(r=>r.canal).filter(Boolean))].sort(), BL_F.canal, "Todos");
  opcoes("bl-f-mpu", [...new Set(BL_ROWS.map(r=>r.mpu||"—"))].sort(), BL_F.mpu, "Todas");
  const fmtBR = d => d ? d.slice(8,10) + "/" + d.slice(5,7) + "/" + d.slice(0,4) : "";
  const selData = document.getElementById("bl-f-data");
  selData.innerHTML = '<option value="">Hoje (ao vivo)</option>' + BL_DIAS.map(d=>`<option value="${d}"${d===BL_DATA?" selected":""}>${fmtBR(d)}</option>`).join("");
  selData.value = BL_DATA;
  document.getElementById("bl-subtitle").textContent = BL_META.foto
    ? "— foto salva de " + fmtBR(BL_META.foto) + (BL_META.planilha ? " (planilha de " + BL_META.planilha + ")" : "")
    : (BL_META.planilha ? "— planilha atualizada em " + BL_META.planilha : "");

  const lista = BL_ROWS.filter(r=>blPassa(r));
  const comBacklog = lista.filter(r=>r.total>0);
  const tot = blSoma(lista,"total"), d2p = blSoma(lista,"d2p");
  const semColeta = comBacklog.filter(r=>!r.col0);
  const n = sdNum;
  renderKpis("bl-kpis", [
    {label:"Backlog total", value:n(tot), icon:"📦", sub: n(comBacklog.length) + " lojas com backlog"},
    {label:"D2+ (mais antigo)", value:n(d2p), icon:"⏳", cls: d2p>0?"warn":"", sub: tot ? (d2p/tot*100).toFixed(1).replace(".",",") + "% do backlog" : ""},
    ...blCardsColeta(lista),
    {label: BL_META.foto ? "Lojas sem coleta no dia" : "Lojas sem coleta hoje", value:n(semColeta.length), icon:"⛔", cls: semColeta.length?"crit":"", sub: n(blSoma(semColeta,"total")) + " pacotes parados"},
    {label:"On hold (D0)", value:n(blSoma(lista,"onhold")), icon:"✋", sub: n(lista.filter(r=>r.occ).length) + " lojas com ocorrência"}
  ]);
  blBarras("bl-chart-aging", [
    {label:"D0", volume:blSoma(lista,"d0"), cor:"var(--text-muted)"},
    {label:"D-1", volume:blSoma(lista,"d1")},
    {label:"D-2", volume:blSoma(lista,"d2")},
    {label:"D2+", volume:d2p, cor:"var(--critical)"}
  ], "", null);
  blBarras("bl-chart-sub", blAgrupar(BL_ROWS.filter(r=>blPassa(r,"sub") && r.total>0), "sub"), BL_F.sub,
    v=>{ BL_F.sub = BL_F.sub===v ? "" : v; BL_F.station = ""; BL_EXP.lojas = false; renderBacklogLoja(); });
  const st = blAgrupar(BL_ROWS.filter(r=>blPassa(r,"station") && r.total>0), "station");
  blBarras("bl-chart-station", BL_EXP.station ? st : st.slice(0, BL_LIM_ST), BL_F.station,
    v=>{ BL_F.station = BL_F.station===v ? "" : v; BL_EXP.lojas = false; renderBacklogLoja(); });
  const more = document.getElementById("bl-station-more");
  more.style.display = st.length > BL_LIM_ST ? "" : "none";
  more.textContent = BL_EXP.station ? "− Mostrar só as " + BL_LIM_ST + " maiores" : "+ Ver todas as " + st.length + " stations";
  renderBacklogLojaTabela();
}
function renderBacklogLojaTabela(){
  const q = BL_F.busca.trim().toLowerCase();
  const segs = {
    todas: r=>r.total>0, d2p: r=>r.d2p>0, semcoleta: r=>r.total>0 && !r.col0,
    occ: r=>!!r.occ, fora: r=>/fora/i.test(r.raio||"")
  };
  let lojas = BL_ROWS.filter(r=>blPassa(r) && segs[BL_F.seg](r));
  if(q) lojas = lojas.filter(r=>[r.id, r.nome, r.station, r.sub, r.cidade, r.occ, r.canal].join(" ").toLowerCase().includes(q));
  const k = BL_F.ordem;
  lojas.sort((a,b)=>(b[k]-a[k]) || (b.total-a.total));
  document.getElementById("bl-lojas-total").innerHTML = `<b>${lojas.length.toLocaleString("pt-BR")}</b> ${lojas.length===1?"loja":"lojas"} · <b>${sdNum(blSoma(lojas,"total"))}</b> pacotes`;
  const vis = BL_EXP.lojas ? lojas.slice(0, 3000) : lojas.slice(0, BL_LIM);
  const cel = v => v ? sdNum(v) : '<span style="opacity:.35">0</span>';
  document.getElementById("bl-tab").innerHTML =
    "<thead><tr><th>#</th><th>Loja</th><th>Nome</th><th>Station</th><th>Sub</th><th>Canal</th><th>Total</th><th>D0</th><th>D-1</th><th>D-2</th><th>D2+</th><th>Coletado D0</th><th>Viagens</th><th>Ocorrência</th><th>On hold</th><th>Raio</th><th>Último done</th><th>Cidade</th><th>Rota MPU</th></tr></thead><tbody>"
    + (vis.map((r,i)=>{
      const fora = /fora/i.test(r.raio||"");
      return `<tr><td>${i+1}</td><td><b>${esc(r.id)}</b></td><td style="max-width:220px;overflow:hidden;text-overflow:ellipsis" title="${esc(r.nome)}">${esc(r.nome)}</td><td>${esc(r.station)}</td><td>${esc(r.sub)}</td><td>${esc(r.canal)}</td>`
        + `<td><b>${sdNum(r.total)}</b></td><td>${cel(r.d0)}</td><td>${cel(r.d1)}</td><td>${cel(r.d2)}</td><td>${r.d2p?`<span class="badge critical">${sdNum(r.d2p)}</span>`:cel(0)}</td>`
        + `<td>${r.col0?sdNum(r.col0):(r.total?'<b style="color:var(--critical)">0</b>':cel(0))}</td><td>${cel(r.trips)}</td>`
        + `<td style="max-width:200px;overflow:hidden;text-overflow:ellipsis" title="${esc(r.occ)}">${esc(r.occ||"—")}</td><td>${cel(r.onhold)}</td>`
        + `<td${fora?' style="color:var(--critical);font-weight:600"':""}>${esc(r.raio||"—")}</td><td>${esc(r.lastDone||"—")}</td><td>${esc(r.cidade||"—")}</td><td>${esc(r.mpu||"—")}</td></tr>`;
    }).join("") || '<tr><td colspan="19"><div class="empty-state">Nenhuma loja nesse recorte.</div></td></tr>') + "</tbody>";
  const more = document.getElementById("bl-more");
  more.style.display = lojas.length > BL_LIM ? "" : "none";
  more.textContent = BL_EXP.lojas ? "− Mostrar só as " + BL_LIM + " primeiras" : "+ Ver todas as " + lojas.length.toLocaleString("pt-BR") + " lojas" + (lojas.length>3000 ? " (até 3.000)" : "");
}
(function(){
  const $ = id => document.getElementById(id);
  if(!$("bl-f-sub")) return;
  const re = ()=>{ BL_EXP.lojas = false; renderBacklogLoja(); };
  $("bl-f-data").addEventListener("change", e=>{
    BL_DATA = e.target.value; BL_EXP.lojas = false;
    $("bl-subtitle").textContent = "— carregando " + (BL_DATA ? "foto de " + BL_DATA.split("-").reverse().join("/") : "dados de hoje") + "…";
    loadBacklogLoja(true);
  });
  $("bl-f-sub").addEventListener("change", e=>{ BL_F.sub = e.target.value; BL_F.station = ""; re(); });
  $("bl-f-station").addEventListener("change", e=>{ BL_F.station = e.target.value; re(); });
  $("bl-f-canal").addEventListener("change", e=>{ BL_F.canal = e.target.value; re(); });
  $("bl-f-mpu").addEventListener("change", e=>{ BL_F.mpu = e.target.value; re(); });
  $("bl-limpar").addEventListener("click", ()=>{ Object.assign(BL_F, {sub:"", station:"", canal:"", mpu:"", seg:"todas", busca:""}); $("bl-busca").value = ""; document.querySelectorAll("#bl-seg button").forEach(b=>b.classList.toggle("active", b.dataset.v==="todas")); re(); });
  $("bl-refresh").addEventListener("click", ()=>{ if(BL_DATA) delete BL_FOTOS[BL_DATA]; loadBacklogLoja(true); });
  $("bl-station-more").addEventListener("click", ()=>{ BL_EXP.station = !BL_EXP.station; renderBacklogLoja(); });
  $("bl-more").addEventListener("click", ()=>{ BL_EXP.lojas = !BL_EXP.lojas; renderBacklogLojaTabela(); });
  $("bl-ordem").addEventListener("change", e=>{ BL_F.ordem = e.target.value; BL_EXP.lojas = false; renderBacklogLojaTabela(); });
  document.querySelectorAll("#bl-seg button").forEach(b=> b.addEventListener("click", ()=>{
    BL_F.seg = b.dataset.v; document.querySelectorAll("#bl-seg button").forEach(x=>x.classList.toggle("active", x===b)); BL_EXP.lojas = false; renderBacklogLojaTabela();
  }));
  let t; $("bl-busca").addEventListener("input", e=>{ clearTimeout(t); t = setTimeout(()=>{ BL_F.busca = e.target.value; BL_EXP.lojas = false; renderBacklogLojaTabela(); }, 200); });
})();

// ==================== VOLUME COLETADO ====================
// ?tipo=volume[&ini&fim] (VolumeColetado.gs). Histórico gravado pelo Apps Script
// (por station: para sempre; por loja: ~6 meses). Filtros próprios.
let VC = null, VC_LOADED = false, VC_PEND = null, VC_PADRAO = true;
const VC_F = { ini:"", fim:"", sub:"", station:"", busca:"" };
const VC_EXP = { station:false, lojas:false };
const VC_LIM_STATION = 12, VC_LIM_LOJAS = 50;
function vcDecode(cols, rows){ return (rows||[]).map(r=>{ const o = {}; cols.forEach((c,i)=>o[c]=r[i]); return o; }); }
function vcAdd(iso, n){ const p = iso.split("-"); return new Date(Date.UTC(+p[0], +p[1]-1, +p[2]+n)).toISOString().slice(0,10); }
function vcDiff(a, b){ const f = s=>{ const p = s.split("-"); return Date.UTC(+p[0], +p[1]-1, +p[2]); }; return Math.round((f(b)-f(a))/864e5); }
function vcPct(v){ return (v>0?"▲ ":v<0?"▼ ":"") + Math.abs(v*100).toFixed(1).replace(".",",") + "%"; }
function loadVolume(ini, fim){
  const box = document.getElementById("vc-loading");
  VC_PADRAO = !ini;
  if(!VC_LOADED){ box.innerHTML = loaderHtml("Carregando volume coletado…"); document.getElementById("vc-conteudo").style.display = "none"; }
  else document.getElementById("vc-subtitle").textContent = "— atualizando…";
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  const req = VC_PEND = fetchViaIframe(API_URL + sep + "tipo=volume" + (ini ? "&ini=" + ini + "&fim=" + fim : ""), 180000);
  req.then(json=>{
    if(req !== VC_PEND) return;
    if(!json || !Array.isArray(json.serie)) throw new Error("resposta sem dados — confira se o VolumeColetado.gs e a rota ?tipo=volume do webapp.gs foram publicados");
    if(!json.serie.length) throw new Error(json.aviso || "histórico vazio");
    VC = json;
    VC.serieO = vcDecode(json.serieCols, json.serie);
    VC.lojasO = vcDecode(json.lojaCols, json.lojas);
    VC_F.ini = json.periodoIni; VC_F.fim = json.periodoFim;
    VC_LOADED = true; VC_PEND = null;
    box.innerHTML = "";
    document.getElementById("vc-conteudo").style.display = "";
    renderVolume();
  }).catch(err=>{
    if(req !== VC_PEND) return;
    VC_PEND = null;
    console.error("Volume coletado:", err);
    if(!VC_LOADED){
      box.innerHTML = '<div class="empty-state">⚠ Não foi possível carregar o volume coletado (' + esc(err.message) + '). <a href="#" id="vc-retry">Tentar de novo</a></div>';
      const a = document.getElementById("vc-retry"); if(a) a.onclick = ev=>{ ev.preventDefault(); loadVolume(); };
    } else document.getElementById("vc-subtitle").textContent = "— não foi possível atualizar (" + err.message + ")";
  });
}
function vcPeriodo(ini, fim){
  if(!ini || !fim) return;
  if(ini > fim){ const t = ini; ini = fim; fim = t; }
  VC_EXP.lojas = false;
  loadVolume(ini, fim);
}
function vcPreset(p){
  if(!VC) return;
  const ult = VC.ultimoFechado;
  if(p==="dia") vcPeriodo(ult, ult);
  else if(p==="7d") vcPeriodo(vcAdd(ult,-6), ult);
  else if(p==="30d") vcPeriodo(vcAdd(ult,-29), ult);
  else if(p==="hoje") vcPeriodo(VC.hoje, VC.hoje);
}
function vcPresetAtual(){
  if(!VC) return "";
  const ult = VC.ultimoFechado, a = VC_F.ini, b = VC_F.fim;
  if(a===VC.hoje && b===VC.hoje) return "hoje";
  if(b!==ult) return "";
  if(a===ult) return "dia";
  if(a===vcAdd(ult,-6)) return "7d";
  if(a===vcAdd(ult,-29)) return "30d";
  return "";
}
function vcPassa(r, ignorar){
  return (ignorar==="sub" || !VC_F.sub || r.sub===VC_F.sub) && (ignorar==="station" || !VC_F.station || r.station===VC_F.station);
}
function vcSoma(lista){ return lista.reduce((t,r)=>t+(+r.volume||0),0); }
function vcAgrupar(lista, campo){
  const m = {};
  lista.forEach(r=>{ const k = r[campo] || "—"; const o = m[k] || (m[k] = {label:k, volume:0, sub:r.sub}); o.volume += +r.volume||0; });
  return Object.values(m).sort((a,b)=>b.volume-a.volume);
}
function vcBarras(elId, grupos, selecionado, onClick, totalRef){
  const el = document.getElementById(elId); if(!el) return;
  if(!grupos.length){ el.innerHTML = '<div class="empty-state">Sem dados para esse filtro.</div>'; return; }
  const max = Math.max(...grupos.map(g=>g.volume)) || 1;
  el.innerHTML = grupos.map((g,i)=>{
    const cls = g.label===selecionado ? "sel" : (selecionado ? "dim" : "");
    return `<div class="sd-bar-row ${cls}" data-i="${i}">
      <div class="sd-bar-label" title="${esc(g.label)}">${esc(g.label)}</div>
      <div class="sd-bar-track"><div class="sd-bar-fill" style="width:${(g.volume/max*100).toFixed(2)}%"></div></div>
      <div class="sd-bar-val">${sdNum(g.volume)}</div>
    </div>`;
  }).join("");
  el.querySelectorAll(".sd-bar-row").forEach(row=>{
    const g = grupos[+row.dataset.i];
    row.addEventListener("mousemove", ev=> sdTip(`<div class="t">${esc(g.label)}</div>
      <div class="r">Volume <b>${sdNum(g.volume)}</b></div>
      ${totalRef ? `<div class="r">% do total <b>${(g.volume/totalRef*100).toFixed(1).replace(".",",")}%</b></div>` : ""}`, ev));
    row.addEventListener("mouseleave", ()=> sdTip(null));
    row.addEventListener("click", ()=>{ sdTip(null); onClick(g.label); });
  });
}
// colunas por dia: período escolhido em laranja, dias anteriores em cinza, hoje (parcial) mais claro
function vcTrend(){
  const el = document.getElementById("vc-chart-trend"); if(!el || !VC) return;
  const ini = [vcAdd(VC_F.fim, -29), VC_F.ini].sort()[0];
  const porDia = {};
  VC.serieO.forEach(r=>{ if(r.dia>=ini && r.dia<=VC_F.fim && vcPassa(r)) porDia[r.dia] = (porDia[r.dia]||0) + (+r.volume||0); });
  const dias = []; for(let d=ini; d<=VC_F.fim; d=vcAdd(d,1)) dias.push(d);
  const vals = dias.map(d=>porDia[d]||0);
  if(!vals.some(Boolean)){ el.innerHTML = '<div class="empty-state">Sem dados para esse filtro.</div>'; return; }
  const W = Math.max(320, el.clientWidth || 600), H = el.clientHeight || 220;
  const m = {l:52, r:10, t:16, b:26}, iw = W-m.l-m.r, ih = H-m.t-m.b;
  const max = Math.max(...vals) * 1.1 || 1;
  const bw = iw / dias.length, gap = Math.min(4, bw*0.25);
  const y = v => m.t + ih - v/max*ih;
  const fmtK = v => v>=1e6 ? (v/1e6).toFixed(1).replace(".",",")+"M" : v>=1e3 ? Math.round(v/1e3)+"k" : String(Math.round(v));
  const ticks = [0, max/1.1/2, max/1.1].map(Math.round);
  const passoX = Math.ceil(dias.length/10);
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Volume coletado por dia">
    ${ticks.map(v=>`<line x1="${m.l}" x2="${W-m.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--grid)" stroke-width="1"/><text x="${m.l-8}" y="${y(v)+4}" text-anchor="end">${fmtK(v)}</text>`).join("")}
    ${dias.map((d,i)=>{
      const v = vals[i], noPer = d>=VC_F.ini && d<=VC_F.fim, parcial = d===VC.hoje;
      const cor = noPer ? "var(--brand)" : "var(--text-muted)";
      const op = parcial ? 0.45 : (noPer ? 1 : 0.35);
      return `<rect class="vc-col" data-i="${i}" x="${(m.l+i*bw+gap/2).toFixed(1)}" y="${y(v).toFixed(1)}" width="${Math.max(1,bw-gap).toFixed(1)}" height="${(m.t+ih-y(v)).toFixed(1)}" rx="2" fill="${cor}" opacity="${op}"/>`
        + ((i%passoX===0 || i===dias.length-1) ? `<text x="${(m.l+i*bw+bw/2).toFixed(1)}" y="${H-6}" text-anchor="middle">${fmtDiaBR(d)}</text>` : "");
    }).join("")}
  </svg>`;
  el.querySelectorAll(".vc-col").forEach(c=>{
    const i = +c.dataset.i, d = dias[i];
    c.style.cursor = "pointer";
    c.addEventListener("mousemove", ev=> sdTip(`<div class="t">${esc(histRotuloDia(d))}${d===VC.hoje?" (parcial)":""}</div><div class="r">Volume <b>${sdNum(vals[i])}</b></div><div class="r" style="opacity:.7">clique para ver só esse dia</div>`, ev));
    c.addEventListener("mouseleave", ()=> sdTip(null));
    c.addEventListener("click", ()=>{ sdTip(null); vcPeriodo(d, d); });
  });
}
function vcNomes(){
  const m = {};
  (DATA||[]).forEach(d=>{ const k = dopKey(d.dop); if(k && d.agencia && d.agencia!=="—") m[k] = d.agencia; });
  return m;
}
function renderVolume(){
  if(!VC) return;
  const nDias = vcDiff(VC_F.ini, VC_F.fim) + 1;
  const per = VC_F.ini===VC_F.fim ? histRotuloDia(VC_F.ini) : fmtDiaBR(VC_F.ini) + " a " + fmtDiaBR(VC_F.fim) + " (" + nDias + " dias)";
  document.getElementById("vc-subtitle").textContent = "— " + per + (VC_F.fim===VC.hoje ? " · hoje ainda em andamento" : "");

  // filtros
  const opcoes = (id, valores, atual, vazio) => { document.getElementById(id).innerHTML = `<option value="">${vazio}</option>` + valores.map(v=>`<option value="${esc(v)}"${v===atual?" selected":""}>${esc(v)}</option>`).join(""); };
  opcoes("vc-f-sub", [...new Set(VC.serieO.map(r=>r.sub).filter(Boolean))].sort(), VC_F.sub, "Todas");
  opcoes("vc-f-station", [...new Set(VC.serieO.filter(r=>vcPassa(r,"station")).map(r=>r.station).filter(Boolean))].sort(), VC_F.station, "Todas");
  ["vc-f-ini","vc-f-fim"].forEach(id=>{ const el = document.getElementById(id); el.value = id==="vc-f-ini" ? VC_F.ini : VC_F.fim; el.min = VC.dias[0]; el.max = VC.dias[VC.dias.length-1]; });
  const pa = vcPresetAtual();
  document.querySelectorAll("#vc-periodo button").forEach(b=>b.classList.toggle("active", b.dataset.p===pa));

  // números
  const cur = VC.serieO.filter(r=>r.dia>=VC_F.ini && r.dia<=VC_F.fim && vcPassa(r));
  const ant = VC.serieO.filter(r=>r.dia>=VC.anteriorIni && r.dia<=VC.anteriorFim && vcPassa(r));
  const tot = vcSoma(cur), totAnt = vcSoma(ant);
  const diasComDado = new Set(cur.map(r=>r.dia)).size || 1;
  const temAnterior = VC.dias.includes(VC.anteriorIni) && VC.dias.includes(VC.anteriorFim) && VC_F.fim!==VC.hoje;
  const lojas = VC.lojasO.filter(r=>vcPassa(r));
  const nLojas = lojas.filter(r=>+r.volume>0).length;
  const stations = vcAgrupar(cur, "station");
  const n = v => sdNum(v);
  renderKpis("vc-kpis", [
    {label:"Volume coletado", value:n(tot), icon:"📦", sub: nDias===1 ? (VC_F.fim===VC.hoje ? "parcial do dia" : "no dia") : nDias + " dias"},
    {label:"Média por dia", value:n(tot/diasComDado), icon:"📅", sub: diasComDado + (diasComDado===1?" dia com coleta":" dias com coleta")},
    {label:"Vs período anterior", value: temAnterior && totAnt ? vcPct(tot/totAnt-1) : "—", icon:"↕️",
      cls: temAnterior && totAnt ? (tot<totAnt ? "warn" : "") : "",
      sub: temAnterior ? (fmtDiaBR(VC.anteriorIni) + (VC.anteriorIni!==VC.anteriorFim ? " a " + fmtDiaBR(VC.anteriorFim) : "") + ": " + n(totAnt)) : "sem histórico do período anterior"},
    {label:"Lojas com coleta", value:n(nLojas), icon:"🏪", sub: nLojas ? "média " + n(tot/nLojas) + " pacotes/loja" : ""},
    {label:"Maior station", value: stations[0] ? esc(stations[0].label) : "—", icon:"🏭", sub: stations[0] ? n(stations[0].volume) + " (" + (stations[0].volume/(tot||1)*100).toFixed(1).replace(".",",") + "%)" : ""}
  ]);

  vcTrend();
  vcBarras("vc-chart-sub", vcAgrupar(VC.serieO.filter(r=>r.dia>=VC_F.ini && r.dia<=VC_F.fim && vcPassa(r,"sub") && (!VC_F.station || r.station===VC_F.station)), "sub"), VC_F.sub,
    v=>{ VC_F.sub = VC_F.sub===v ? "" : v; VC_F.station = ""; VC_EXP.lojas = false; renderVolume(); }, tot);
  const stG = vcAgrupar(VC.serieO.filter(r=>r.dia>=VC_F.ini && r.dia<=VC_F.fim && vcPassa(r,"station")), "station");
  vcBarras("vc-chart-station", VC_EXP.station ? stG : stG.slice(0, VC_LIM_STATION), VC_F.station,
    v=>{ VC_F.station = VC_F.station===v ? "" : v; VC_EXP.lojas = false; renderVolume(); }, tot);
  const more = document.getElementById("vc-station-more");
  more.style.display = stG.length > VC_LIM_STATION ? "" : "none";
  more.textContent = VC_EXP.station ? "− Mostrar só as " + VC_LIM_STATION + " maiores" : "+ Ver todas as " + stG.length + " stations";

  renderVolumeLojas();
}
function renderVolumeLojas(){
  if(!VC) return;
  const nomes = vcNomes();
  const q = VC_F.busca.trim().toLowerCase();
  let lojas = VC.lojasO.filter(r=>vcPassa(r) && +r.volume>0).map(r=>{
    const shop = String(r.shop), nome = /^dop/i.test(shop) ? (nomes[dopKey(shop)] || "") : "";
    return {shop, nome, station:r.station, sub:r.sub, volume:+r.volume||0, dias:+r.dias||0};
  });
  if(q) lojas = lojas.filter(o=>[o.shop, o.nome, o.station, o.sub].join(" ").toLowerCase().includes(q));
  lojas.sort((a,b)=>b.volume-a.volume);
  const tot = lojas.reduce((t,o)=>t+o.volume,0) || 1;
  document.getElementById("vc-lojas-total").innerHTML = `<b>${lojas.length.toLocaleString("pt-BR")}</b> ${lojas.length===1?"loja":"lojas"}`;
  const aviso = [];
  if(VC.lojaAviso) aviso.push(VC.lojaAviso);
  aviso.push("Nome aparece só para DOPs que estão na base do painel; sellers aparecem pelo Shop ID.");
  document.getElementById("vc-lojas-aviso").textContent = aviso.join(" ");
  const vis = VC_EXP.lojas ? lojas.slice(0, 3000) : lojas.slice(0, VC_LIM_LOJAS);
  document.getElementById("vc-tab-lojas").innerHTML =
    "<thead><tr><th>#</th><th>Loja</th><th>Nome</th><th>Station</th><th>Sub-regional</th><th>Volume</th><th>Dias com coleta</th><th>Média por dia</th><th>% do total</th></tr></thead><tbody>"
    + (vis.map((o,i)=>`<tr><td>${i+1}</td><td><b>${esc(o.shop)}</b></td><td>${esc(o.nome||"—")}</td><td>${esc(o.station)}</td><td>${esc(o.sub)}</td><td><b>${sdNum(o.volume)}</b></td><td>${o.dias}</td><td>${sdNum(o.volume/(o.dias||1))}</td><td>${(o.volume/tot*100).toFixed(2).replace(".",",")}%</td></tr>`).join("")
      || '<tr><td colspan="9"><div class="empty-state">Nenhuma loja com coleta nesse recorte.</div></td></tr>') + "</tbody>";
  const more = document.getElementById("vc-lojas-more");
  more.style.display = lojas.length > VC_LIM_LOJAS ? "" : "none";
  more.textContent = VC_EXP.lojas ? "− Mostrar só as " + VC_LIM_LOJAS + " maiores" : "+ Ver todas as " + lojas.length.toLocaleString("pt-BR") + " lojas" + (lojas.length>3000 ? " (até 3.000)" : "");
}
(function(){
  const $ = id => document.getElementById(id);
  if(!$("vc-f-ini")) return;
  $("vc-f-ini").addEventListener("change", e=>{ if(e.target.value) vcPeriodo(e.target.value, VC_F.fim && VC_F.fim>=e.target.value ? VC_F.fim : e.target.value); });
  $("vc-f-fim").addEventListener("change", e=>{ if(e.target.value) vcPeriodo(VC_F.ini && VC_F.ini<=e.target.value ? VC_F.ini : e.target.value, e.target.value); });
  document.querySelectorAll("#vc-periodo button").forEach(b=> b.addEventListener("click", ()=> vcPreset(b.dataset.p)));
  $("vc-f-sub").addEventListener("change", e=>{ VC_F.sub = e.target.value; VC_F.station = ""; VC_EXP.lojas = false; renderVolume(); });
  $("vc-f-station").addEventListener("change", e=>{ VC_F.station = e.target.value; VC_EXP.lojas = false; renderVolume(); });
  $("vc-limpar").addEventListener("click", ()=>{ VC_F.sub = ""; VC_F.station = ""; VC_F.busca = ""; $("vc-busca").value = ""; VC_EXP.station = VC_EXP.lojas = false; if(VC && VC_F.ini===VC.ultimoFechado && VC_F.fim===VC.ultimoFechado) renderVolume(); else loadVolume(); });
  $("vc-station-more").addEventListener("click", ()=>{ VC_EXP.station = !VC_EXP.station; renderVolume(); });
  $("vc-lojas-more").addEventListener("click", ()=>{ VC_EXP.lojas = !VC_EXP.lojas; renderVolumeLojas(); });
  let t; $("vc-busca").addEventListener("input", e=>{ clearTimeout(t); t = setTimeout(()=>{ VC_F.busca = e.target.value; VC_EXP.lojas = false; renderVolumeLojas(); }, 200); });
  window.addEventListener("resize", ()=>{ if(VC_LOADED && document.getElementById("sec-volume").classList.contains("active")) vcTrend(); });
})();

// ==================== DESEMPENHO POR LOJA (ID da Loja) ====================
// Base de visitas a lojas/sellers (?tipo=desempenholoja, DesempenhoLoja.gs).
// "agg" = contagem de visitas por dia/sub/station/3PL/performance/justificativa/raio;
// "det" = só as visitas com problema (NSS, NS 3PL, PP) para o detalhe por loja.
// % = performance ÷ (Full Pickup + No Show 3PL + No Show Seller + Partial Pickup),
// igual ao Data Studio (Disabled, Reassigned e evaluate ficam fora da conta).
let LD_LOADED = false, LD_PROMESSA = null;
let LD_AGG = [], LD_DET = [], LD_DIAS = [];
const LD_F = { ini:"", fim:"", sub:"", station:"", transp:"", raio:"", det:"todas", busca:"", vPerf:"", vJust:"", vReinc:false, vBusca:"" };
const LD_EXP = { det:false, vis:false };
let LD_VIS = [], LD_VIS_DIAS = [];
const LD_PERFS = ["Full Pickup", "No Show 3PL", "No Show Seller", "Partial Pickup"];
const LD_SIGLA = { "Full Pickup":"FP", "No Show 3PL":"NSD", "No Show Seller":"NSS", "Partial Pickup":"PP" };
const ldPct = (a,b) => b ? (a/b*100).toFixed(2).replace(".",",")+"%" : "—";
function ldDecode(bloco){
  const cols = bloco.cols, dic = bloco.dic;
  return bloco.rows.map((l,i)=>{ const o = {}; cols.forEach((c,j)=>{ o[c] = dic[j][l[j]]; }); if(bloco.qtd) o.n = bloco.qtd[i]; return o; });
}
// Cache no navegador (IndexedDB — a resposta é grande demais pro localStorage).
// Ao abrir o painel, mostra na hora a última base guardada e busca a nova
// em segundo plano; quando chega, troca sem piscar a tela.
const LD_IDB = { db:"bi-operacional-shopee", store:"cache", chave:"desempenholoja" };
function ldIdb(modo, fn){
  return new Promise((resolve, reject)=>{
    try{
      const req = indexedDB.open(LD_IDB.db, 1);
      req.onupgradeneeded = ()=> req.result.createObjectStore(LD_IDB.store);
      req.onerror = ()=> reject(req.error);
      req.onsuccess = ()=>{
        const db = req.result;
        const tx = db.transaction(LD_IDB.store, modo);
        const r = fn(tx.objectStore(LD_IDB.store));
        tx.oncomplete = ()=>{ db.close(); resolve(r && r.result); };
        tx.onerror = ()=>{ db.close(); reject(tx.error); };
      };
    } catch(e){ reject(e); }
  });
}
const ldCacheLer = ()=> ldIdb("readonly", st=> st.get(LD_IDB.chave)).catch(()=>null);
const ldCacheSalvar = json => ldIdb("readwrite", st=> st.put({ salvoEm: Date.now(), json }, LD_IDB.chave)).catch(()=>{});
let LD_CACHE_EM = 0;
function ldAplicar(json){
  LD_AGG = ldDecode(json.agg);
  LD_DET = ldDecode(json.det);
  LD_VIS = json.vis ? ldDecode(json.vis) : [];
  LD_VIS_DIAS = (json.vis && json.vis.dias) || [];
  const ultAntes = LD_DIAS[LD_DIAS.length-1];
  LD_DIAS = [...new Set(LD_AGG.map(r=>r.data))].filter(Boolean).sort();
  if(!LD_F.ini || (LD_F.ini===ultAntes && LD_F.fim===ultAntes)) ldPreset("dia");
  LD_LOADED = true;
  // card "Sellers sem coleta (D-1)" do Resumo Geral usa essas visitas
  try{ if(DATA && DATA.length) renderKpis("kpi-grid", kpiCardsPrimary(CURRENT_ROWS || filtered())); }catch(e){}
  document.getElementById("ld-loading").innerHTML = "";
  document.getElementById("ld-conteudo").style.display = "";
  if(document.getElementById("sec-loja").classList.contains("active")) renderLoja();
}
// Nome do seller / PUDO no Desempenho por Loja. A base de visitas só traz o ID
// ("Unique 747025308", "DOP4988"), então o nome vem de duas bases que o painel
// já tem: a do Backlog Seller & PUDO (ID + shop Name, sellers e PUDOs) e, para
// DOPs, a BASE_TRATADA. "Seller Group" é um grupo de várias lojas: fica sem nome.
const LD_NOMES = {};
function ldChaveLoja(v){
  const s = String(v==null?"":v).trim();
  if(/^seller\s*group/i.test(s)) return "";
  const d = s.replace(/\D/g,"");
  return d ? (/^dop/i.test(s) ? "DOP" + d : d) : "";
}
function ldGuardarNomes(){
  (BL_ROWS||[]).forEach(r=>{ const k = ldChaveLoja(r.id); const nm = String(r.nome||"").trim(); if(k && nm && nm!=="—") LD_NOMES[k] = nm; });
}
let LD_NOMES_BASE = null, LD_NOMES_BASE_DE = null;
function ldNome(loja){
  const k = ldChaveLoja(loja); if(!k) return "";
  if(LD_NOMES[k]) return LD_NOMES[k];
  if(k.startsWith("DOP")){
    if(LD_NOMES_BASE_DE !== DATA){ LD_NOMES_BASE = vcNomes(); LD_NOMES_BASE_DE = DATA; }
    return LD_NOMES_BASE[k.slice(3)] || "";
  }
  return "";
}
function ldCelulaNome(loja){
  const nm = ldNome(loja);
  return nm ? `<div style="font-size:12px;font-weight:500;color:var(--text-muted);max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(nm)}">${esc(nm)}</div>` : "";
}
function loadLoja(silencioso){
  // traz a base do Backlog Seller & PUDO em segundo plano, só pelos nomes das lojas
  if(!BL_LOADED && !BL_PEND){ try{ loadBacklogLoja(true); } catch(e){} }
  const box = document.getElementById("ld-loading");
  if(!silencioso && !LD_LOADED){
    box.innerHTML = loaderHtml("Carregando desempenho por loja…");
    document.getElementById("ld-conteudo").style.display = "none";
  }
  if(LD_PROMESSA) return LD_PROMESSA;
  LD_PROMESSA = (async ()=>{
    try{
      // 1) se ainda não tem nada na tela, usa a cópia guardada (abre na hora)
      if(!LD_LOADED){
        const c = await ldCacheLer();
        if(c && c.json && c.json.agg && c.json.det && !LD_LOADED){ LD_CACHE_EM = c.salvoEm; ldAplicar(c.json); }
      }
      // 2) busca a versão nova no Apps Script
      const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
      const json = await fetchViaIframe(API_URL + sep + "tipo=desempenholoja", 120000);
      if(!json || !json.agg || !json.det) throw new Error("resposta sem dados — confira se o DesempenhoLoja.gs e o webapp.gs novos foram publicados");
      LD_CACHE_EM = 0;
      ldAplicar(json);
      ldCacheSalvar(json);
    } catch(err){
      console.error("Desempenho por loja:", err);
      if(!LD_LOADED && document.getElementById("sec-loja").classList.contains("active")){
        box.innerHTML = '<div class="empty-state">⚠ Não foi possível carregar o desempenho por loja (' + esc(err.message) + '). <a href="#" id="ld-retry">Tentar de novo</a></div>';
        const a = document.getElementById("ld-retry"); if(a) a.onclick = ev=>{ ev.preventDefault(); loadLoja(); };
      }
    } finally { LD_PROMESSA = null; }
  })();
  return LD_PROMESSA;
}
function ldPreset(p){
  const ult = LD_DIAS[LD_DIAS.length-1] || "";
  // "Último dia" = último dia JÁ AVALIADO: enquanto a base não avalia as visitas,
  // elas vêm todas como "evaluate" (o dia aparecia zerado). Pula esses dias.
  const avaliados = new Set(LD_AGG.filter(r=> LD_PERFS.includes(r.perf)).map(r=>r.data));
  const ultFechado = LD_DIAS.filter(d=> avaliados.has(d)).pop() || ult;
  if(p==="dia"){ LD_F.ini = ultFechado; LD_F.fim = ultFechado; }
  else if(p==="7d"){ const ds = LD_DIAS.slice(-7); LD_F.ini = ds[0]||ult; LD_F.fim = ult; }
  else if(p==="semana"){
    const q = ult.split("-"); const d = new Date(Date.UTC(+q[0], +q[1]-1, +q[2]));
    d.setUTCDate(d.getUTCDate() - ((d.getUTCDay()+6)%7));
    LD_F.ini = d.toISOString().slice(0,10); LD_F.fim = ult;
  }
  else { LD_F.ini = LD_DIAS[0]||""; LD_F.fim = ult; }
}
function ldPresetAtual(){
  for(const p of ["dia","semana","7d","tudo"]){
    const salvo = {ini:LD_F.ini, fim:LD_F.fim}; ldPreset(p);
    const igual = LD_F.ini===salvo.ini && LD_F.fim===salvo.fim;
    LD_F.ini = salvo.ini; LD_F.fim = salvo.fim;
    if(igual) return p;
  }
  return "";
}
function ldPassa(r, ignorar, semPeriodo){
  return (semPeriodo || ((!LD_F.ini || r.data>=LD_F.ini) && (!LD_F.fim || r.data<=LD_F.fim)))
    && (ignorar==="sub" || !LD_F.sub || r.sub===LD_F.sub)
    && (ignorar==="station" || !LD_F.station || r.station===LD_F.station)
    && (ignorar==="transp" || !LD_F.transp || r.transp===LD_F.transp)
    && (ignorar==="raio" || !LD_F.raio || r.raio===LD_F.raio);
}
// soma visitas por performance (+ NSS fora do raio) numa lista de linhas agregadas
function ldConta(lista){
  const o = { fp:0, nsd:0, nss:0, pp:0, nssFora:0, outros:0, den:0 };
  lista.forEach(r=>{
    if(r.perf==="Full Pickup") o.fp += r.n;
    else if(r.perf==="No Show 3PL") o.nsd += r.n;
    else if(r.perf==="No Show Seller"){ o.nss += r.n; if(r.raio==="Fora do raio") o.nssFora += r.n; }
    else if(r.perf==="Partial Pickup") o.pp += r.n;
    else o.outros += r.n;
  });
  o.den = o.fp + o.nsd + o.nss + o.pp;
  return o;
}
function ldAgrupar(lista, chaveFn){
  const m = {};
  lista.forEach(r=>{ const k = chaveFn(r); (m[k] || (m[k] = [])).push(r); });
  return Object.keys(m).map(k=>{ const o = ldConta(m[k]); o.label = k; return o; });
}
function ldPreencherFiltros(){
  const opcoes = (id, valores, atual, vazio) => {
    document.getElementById(id).innerHTML = `<option value="">${vazio}</option>` + valores.map(v=>`<option value="${esc(v)}"${v===atual?" selected":""}>${esc(v)}</option>`).join("");
  };
  opcoes("ld-f-sub", [...new Set(LD_AGG.map(r=>r.sub).filter(Boolean))].sort(), LD_F.sub, "Todas");
  opcoes("ld-f-station", [...new Set(LD_AGG.filter(r=>ldPassa(r,"station",true)).map(r=>r.station).filter(Boolean))].sort(), LD_F.station, "Todas");
  opcoes("ld-f-transp", [...new Set(LD_AGG.map(r=>r.transp).filter(Boolean))].sort(), LD_F.transp, "Todas");
  opcoes("ld-f-raio", [...new Set(LD_AGG.map(r=>r.raio).filter(Boolean))].sort(), LD_F.raio, "Todos");
  ["ld-f-ini","ld-f-fim"].forEach(id=>{ const el = document.getElementById(id); el.value = id==="ld-f-ini" ? LD_F.ini : LD_F.fim; if(LD_DIAS.length){ el.min = LD_DIAS[0]; el.max = LD_DIAS[LD_DIAS.length-1]; } });
  const pa = ldPresetAtual();
  document.querySelectorAll("#ld-periodo button").forEach(b=>b.classList.toggle("active", b.dataset.p===pa));
}
// célula de % com cor (FP: quanto maior melhor; demais: quanto menor melhor)
function ldCel(v, den, tipo){
  if(!den) return "<td>—</td>";
  const p = v/den;
  let cls = "";
  if(tipo==="fp") cls = p>=0.9 ? "good" : p>=0.8 ? "warning" : "critical";
  else if(tipo==="nss") cls = p<=0.08 ? "good" : p<=0.12 ? "warning" : "critical";
  else cls = p<=0.01 ? "good" : p<=0.02 ? "warning" : "critical";
  return `<td><span class="badge ${cls}">${ldPct(v, den)}</span></td>`;
}
function ldLinhaPerf(o){ return ldCel(o.fp,o.den,"fp") + ldCel(o.nsd,o.den,"nsd") + ldCel(o.nss,o.den,"nss") + ldCel(o.pp,o.den,"pp"); }
const LD_CAB_PERF = "<th>Full Pickup</th><th>No Show 3PL</th><th>No Show Seller</th><th>Partial Pickup</th>";
function renderLoja(){
  if(!LD_LOADED) return;
  ldPreencherFiltros();
  const lista = LD_AGG.filter(r=>ldPassa(r));
  const t = ldConta(lista);
  const n = v => (v||0).toLocaleString("pt-BR");
  const per = LD_F.ini===LD_F.fim ? histRotuloDia(LD_F.ini) : fmtDiaBR(LD_F.ini) + " a " + fmtDiaBR(LD_F.fim);
  const ldSemAval = LD_DIAS.filter(d=> d>=LD_F.ini && d<=LD_F.fim && !LD_AGG.some(r=>r.data===d && LD_PERFS.includes(r.perf)));
  document.getElementById("ld-subtitle").textContent = "— " + per
    + (ldSemAval.length ? " · ⚠ " + ldSemAval.map(fmtDiaBR).join(", ") + " ainda sem avaliação na base (visitas em \"evaluate\")" : (LD_F.fim===LD_DIAS[LD_DIAS.length-1] ? " (último dia pode estar em andamento)" : "")) + (LD_CACHE_EM ? " · cópia salva às " + new Date(LD_CACHE_EM).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}) + ", atualizando…" : "");
  // reincidentes: loja com No Show Seller em 2 dias ou mais no período
  const detPer = LD_DET.filter(r=>ldPassa(r));
  const diasNss = {};
  detPer.forEach(r=>{ if(r.perf==="No Show Seller"){ (diasNss[r.loja] || (diasNss[r.loja] = new Set())).add(r.data); } });
  const reinc = Object.values(diasNss).filter(s=>s.size>=2).length;
  renderKpis("ld-kpis", [
    {label:"Visitas", value:n(t.den), icon:"🏪", sub: n(t.outros) + " fora da conta (desativadas, reatribuídas ou ainda em avaliação)"},
    {label:"% Full Pickup", value: ldPct(t.fp, t.den), icon:"✅", cls: t.den && t.fp/t.den < 0.85 ? "warn" : ""},
    {label:"% No Show Seller", value: ldPct(t.nss, t.den), icon:"🙅", cls: t.den && t.nss/t.den > 0.1 ? "crit" : "warn", sub: n(t.nss) + " visitas · " + ldPct(t.nssFora, t.den) + " fora do raio"},
    {label:"% No Show 3PL", value: ldPct(t.nsd, t.den), icon:"🚚", cls: t.nsd>0 ? "warn" : "", sub: n(t.nsd) + " visitas"},
    {label:"% Partial Pickup", value: ldPct(t.pp, t.den), icon:"📦", sub: n(t.pp) + " visitas"},
    {label:"Lojas reincidentes", value:n(reinc), icon:"🔁", cls: reinc>0 ? "warn" : "", sub:"No Show Seller em 2+ dias do período"},
  ]);
  // por dia
  const dias = ldAgrupar(lista, r=>r.data).sort((a,b)=>b.label.localeCompare(a.label));
  const tot = ldConta(lista);
  document.getElementById("ld-tab-dia").innerHTML = "<thead><tr><th>Dia</th><th>Visitas</th>" + LD_CAB_PERF + "</tr></thead><tbody>"
    + dias.map(d=>`<tr data-dia="${d.label}"><td>${esc(histRotuloDia(d.label))}</td><td>${n(d.den)}</td>${ldLinhaPerf(d)}</tr>`).join("")
    + (dias.length>1 ? `<tr style="font-weight:700"><td>Total</td><td>${n(tot.den)}</td>${ldLinhaPerf(tot)}</tr>` : "")
    + (dias.length ? "" : '<tr><td colspan="6"><div class="empty-state">Sem visitas nesse filtro.</div></td></tr>') + "</tbody>";
  document.querySelectorAll("#ld-tab-dia tbody tr[data-dia]").forEach(tr=> tr.onclick = ()=>{ LD_F.ini = LD_F.fim = tr.dataset.dia; renderLoja(); });
  // por semana (sempre usa todos os dias da base, respeitando os outros filtros)
  const semanas = ldAgrupar(LD_AGG.filter(r=>ldPassa(r,null,true)), r=>String(msSemanaIso(r.data))).sort((a,b)=>+b.label - +a.label);
  document.getElementById("ld-tab-semana").innerHTML = "<thead><tr><th>Semana</th><th>Visitas</th>" + LD_CAB_PERF + "</tr></thead><tbody>"
    + semanas.map(s=>`<tr><td>Week ${esc(s.label)}</td><td>${n(s.den)}</td>${ldLinhaPerf(s)}</tr>`).join("") + "</tbody>";
  // por 3PL (ignora o próprio filtro de transportadora pra comparar)
  const lista3 = LD_AGG.filter(r=>ldPassa(r,"transp"));
  const t3 = ldConta(lista3);
  const tps = ldAgrupar(lista3, r=>r.transp || "Sem transportadora").filter(x=>x.den>0).sort((a,b)=>b.den-a.den);
  document.getElementById("ld-tab-3pl").innerHTML = "<thead><tr><th>3PL</th><th>Representatividade</th>" + LD_CAB_PERF + "<th>% NSS fora do raio</th></tr></thead><tbody>"
    + tps.map(x=>`<tr data-tp="${esc(x.label)}"${x.label===LD_F.transp?' class="row-selected"':""}><td><b>${esc(x.label)}</b></td><td>${ldPct(x.den, t3.den)}</td>${ldLinhaPerf(x)}<td>${ldPct(x.nssFora, x.den)}</td></tr>`).join("")
    + `<tr style="font-weight:700"><td>Total</td><td>100%</td>${ldLinhaPerf(t3)}<td>${ldPct(t3.nssFora, t3.den)}</td></tr></tbody>`;
  document.querySelectorAll("#ld-tab-3pl tbody tr[data-tp]").forEach(tr=> tr.onclick = ()=>{ const v = tr.dataset.tp==="Sem transportadora" ? "" : tr.dataset.tp; LD_F.transp = LD_F.transp===v ? "" : v; renderLoja(); });
  // justificativas por dia: colunas = (performance, justificativa) que aparecem no período
  const justTxt = (perf, j) => {
    if(!j) return perf==="Full Pickup" ? "Sem justificativa" : "Não justificado";
    return j.replace("Não havia pacotes para coletar","Sem pacotes").replace("Não tenho mais espaço no baú","Sem espaço")
      .replace("Não localizei o endereço","Não achei o local").replace("Não passei pelo endereço","Não passei no local");
  };
  const colsJ = {};
  lista.forEach(r=>{ if(LD_PERFS.includes(r.perf)){ const k = r.perf + "|" + r.just; colsJ[k] = (colsJ[k]||0) + r.n; } });
  const ordemPerf = p => LD_PERFS.indexOf(p);
  const chavesJ = Object.keys(colsJ).sort((a,b)=>{ const [pa,ja]=a.split("|"), [pb,jb]=b.split("|"); return (ordemPerf(pa)-ordemPerf(pb)) || (colsJ[b]-colsJ[a]); });
  const porDiaJ = {};
  lista.forEach(r=>{
    const d = porDiaJ[r.data] || (porDiaJ[r.data] = {den:0});
    if(LD_PERFS.includes(r.perf)){ d.den += r.n; const k = r.perf + "|" + r.just; d[k] = (d[k]||0) + r.n; }
  });
  document.getElementById("ld-tab-just").innerHTML = "<thead><tr><th>Dia</th>"
    + chavesJ.map(k=>{ const [p,j] = k.split("|"); return `<th title="${esc(p + " — " + (j||"sem justificativa"))}">${LD_SIGLA[p]} - ${esc(justTxt(p,j))}</th>`; }).join("") + "</tr></thead><tbody>"
    + Object.keys(porDiaJ).sort().reverse().map(dia=>{
        const d = porDiaJ[dia];
        return `<tr><td>${fmtDiaBR(dia)}</td>` + chavesJ.map(k=>{
          const v = d[k] || 0;
          if(!v) return "<td></td>";
          const ruim = !k.startsWith("Full Pickup");
          return `<td${ruim && v/d.den>=0.05 ? ' style="color:var(--critical);font-weight:700"' : ""}>${ldPct(v, d.den)}</td>`;
        }).join("") + "</tr>";
      }).join("") + "</tbody>";
  // por station
  const listaSt = LD_AGG.filter(r=>ldPassa(r,"station"));
  const sts = ldAgrupar(listaSt, r=>r.station).filter(x=>x.den>0).sort((a,b)=>(a.fp/a.den)-(b.fp/b.den));
  const subDe = {}; listaSt.forEach(r=>{ subDe[r.station] = r.sub; });
  document.getElementById("ld-tab-station").innerHTML = "<thead><tr><th>Station</th><th>Sub-regional</th><th>Visitas</th>" + LD_CAB_PERF + "<th>% NSS fora do raio</th></tr></thead><tbody>"
    + sts.map(x=>`<tr data-st="${esc(x.label)}"${x.label===LD_F.station?' class="row-selected"':""}><td><b>${esc(x.label)}</b></td><td>${esc(subDe[x.label]||"")}</td><td>${n(x.den)}</td>${ldLinhaPerf(x)}<td>${ldPct(x.nssFora, x.den)}</td></tr>`).join("") + "</tbody>";
  document.querySelectorAll("#ld-tab-station tbody tr[data-st]").forEach(tr=> tr.onclick = ()=>{ LD_F.station = LD_F.station===tr.dataset.st ? "" : tr.dataset.st; renderLoja(); });
  renderLojaDetalhe(detPer, diasNss);
  renderLojaVisitas(diasNss);
}
function renderLojaDetalhe(detPer, diasNss){
  if(!detPer){
    detPer = LD_DET.filter(r=>ldPassa(r));
    diasNss = {};
    detPer.forEach(r=>{ if(r.perf==="No Show Seller"){ (diasNss[r.loja] || (diasNss[r.loja] = new Set())).add(r.data); } });
  }
  const q = LD_F.busca.trim().toLowerCase();
  const porLoja = {};
  detPer.forEach(r=>{
    if(LD_F.det!=="todas" && LD_F.det!=="reinc" && r.perf!==LD_F.det) return;
    const o = porLoja[r.loja] || (porLoja[r.loja] = { loja:r.loja, station:r.station, sub:r.sub, nss:0, nsd:0, pp:0, fora:0, dias:new Set(), ult:"", rota:"", transp:"", just:{} });
    if(r.perf==="No Show Seller") o.nss++; else if(r.perf==="No Show 3PL") o.nsd++; else o.pp++;
    if(r.raio==="Fora do raio") o.fora++;
    o.dias.add(r.data);
    if(r.data >= o.ult){ o.ult = r.data; o.rota = r.rota; o.transp = r.transp; o.station = r.station; }
    const j = r.just || "Sem justificativa"; o.just[j] = (o.just[j]||0) + 1;
  });
  let lojas = Object.values(porLoja).map(o=>{ o.total = o.nss + o.nsd + o.pp; o.reinc = (diasNss[o.loja] ? diasNss[o.loja].size : 0) >= 2; return o; });
  if(LD_F.det==="reinc") lojas = lojas.filter(o=>o.reinc);
  if(q) lojas = lojas.filter(o=>[o.loja, ldNome(o.loja), o.station, o.sub, o.rota, o.transp].join(" ").toLowerCase().includes(q));
  lojas.sort((a,b)=>(b.total-a.total) || (b.dias.size-a.dias.size) || b.ult.localeCompare(a.ult));
  const LIM = 50;
  const vis = LD_EXP.det ? lojas.slice(0, 2000) : lojas.slice(0, LIM);
  document.getElementById("ld-det-total").innerHTML = `<b>${lojas.length.toLocaleString("pt-BR")}</b> ${lojas.length===1?"loja":"lojas"} com ocorrência`;
  document.getElementById("ld-tab-det").innerHTML =
    "<thead><tr><th>Loja</th><th>Station</th><th>Ocorrências</th><th>No Show Seller</th><th>No Show 3PL</th><th>Partial Pickup</th><th>Dias</th><th>Fora do raio</th><th>Justificativa mais comum</th><th>Última</th><th>Rota (última)</th><th>3PL</th></tr></thead><tbody>"
    + (vis.map(o=>{
        const jTop = Object.entries(o.just).sort((a,b)=>b[1]-a[1])[0];
        return `<tr><td><b>${esc(o.loja)}</b>${o.reinc?' <span class="badge critical" title="No Show Seller em 2 ou mais dias">reincidente</span>':""}${ldCelulaNome(o.loja)}</td><td>${esc(o.station)}</td><td><b>${o.total}</b></td><td>${o.nss||""}</td><td>${o.nsd||""}</td><td>${o.pp||""}</td><td>${o.dias.size}</td><td>${o.fora||""}</td><td>${jTop?esc(jTop[0]):""}</td><td>${fmtDiaBR(o.ult)}</td><td style="max-width:240px;overflow:hidden;text-overflow:ellipsis" title="${esc(o.rota)}">${esc(o.rota)}</td><td>${esc(o.transp||"—")}</td></tr>`;
      }).join("") || '<tr><td colspan="12"><div class="empty-state">Nenhuma loja com ocorrência nesse recorte.</div></td></tr>') + "</tbody>";
  const more = document.getElementById("ld-det-more");
  more.style.display = lojas.length > LIM ? "" : "none";
  more.textContent = LD_EXP.det ? "− Mostrar só as " + LIM + " primeiras" : "+ Ver todas as " + lojas.length.toLocaleString("pt-BR") + " lojas" + (lojas.length>2000 ? " (até 2.000)" : "");
}
(function(){
  const recarregar = ()=> renderLoja();
  document.querySelectorAll("#ld-periodo button").forEach(b=> b.addEventListener("click", ()=>{ ldPreset(b.dataset.p); recarregar(); }));
  document.getElementById("ld-f-ini").addEventListener("change", e=>{ LD_F.ini = e.target.value; if(LD_F.fim && LD_F.ini > LD_F.fim) LD_F.fim = LD_F.ini; recarregar(); });
  document.getElementById("ld-f-fim").addEventListener("change", e=>{ LD_F.fim = e.target.value; if(LD_F.ini && LD_F.fim < LD_F.ini) LD_F.ini = LD_F.fim; recarregar(); });
  document.getElementById("ld-f-sub").addEventListener("change", e=>{ LD_F.sub = e.target.value; LD_F.station = ""; recarregar(); });
  document.getElementById("ld-f-station").addEventListener("change", e=>{ LD_F.station = e.target.value; recarregar(); });
  document.getElementById("ld-f-transp").addEventListener("change", e=>{ LD_F.transp = e.target.value; recarregar(); });
  document.getElementById("ld-f-raio").addEventListener("change", e=>{ LD_F.raio = e.target.value; recarregar(); });
  document.getElementById("ld-limpar").addEventListener("click", ()=>{ LD_F.sub = LD_F.station = LD_F.transp = LD_F.raio = LD_F.busca = ""; document.getElementById("ld-busca").value = ""; ldPreset("dia"); recarregar(); });
  document.getElementById("ld-det-more").addEventListener("click", ()=>{ LD_EXP.det = !LD_EXP.det; renderLojaDetalhe(); });
  document.querySelectorAll("#ld-det-seg button").forEach(b=> b.addEventListener("click", ()=>{
    LD_F.det = b.dataset.v; LD_EXP.det = false;
    document.querySelectorAll("#ld-det-seg button").forEach(x=>x.classList.toggle("active", x===b));
    renderLojaDetalhe();
  }));
  let t; document.getElementById("ld-busca").addEventListener("input", e=>{ clearTimeout(t); t = setTimeout(()=>{ LD_F.busca = e.target.value; renderLojaDetalhe(); }, 200); });
})();

// ---- Detalhes gerais: uma linha por visita (como o quadro do Data Studio) ----
// Últimos 7 dias: todas as visitas (inclusive Full Pickup). Antes disso, só as
// visitas com problema (NSS, NS 3PL, PP) — a base completa seria grande demais.
function renderLojaVisitas(diasNss){
  if(!diasNss){
    diasNss = {};
    LD_DET.filter(r=>ldPassa(r)).forEach(r=>{ if(r.perf==="No Show Seller"){ (diasNss[r.loja] || (diasNss[r.loja] = new Set())).add(r.data); } });
  }
  const cobreTudo = LD_VIS_DIAS.length && LD_F.ini >= LD_VIS_DIAS[0];
  const fonte = cobreTudo ? LD_VIS : LD_DET.concat(LD_VIS.filter(r=>!["No Show Seller","No Show 3PL","Partial Pickup"].includes(r.perf)));
  const nota = document.getElementById("ld-vis-nota");
  nota.style.display = cobreTudo ? "none" : "";
  nota.textContent = cobreTudo ? "" : "Visitas Full Pickup só ficam guardadas para os últimos 7 dias (" + fmtDiaBR(LD_VIS_DIAS[0]||"") + " em diante). Antes disso aparecem só No Show e Partial Pickup.";
  const base = fonte.filter(r=>ldPassa(r));
  // opções de justificativa conforme o que existe no recorte
  const selJ = document.getElementById("ld-vis-just");
  const justs = [...new Set(base.filter(r=>!LD_F.vPerf || r.perf===LD_F.vPerf).map(r=>r.just||"(sem justificativa)"))].sort();
  if(LD_F.vJust && !justs.includes(LD_F.vJust)) LD_F.vJust = "";
  selJ.innerHTML = '<option value="">Todas</option>' + justs.map(j=>`<option value="${esc(j)}"${j===LD_F.vJust?" selected":""}>${esc(j)}</option>`).join("");
  const q = LD_F.vBusca.trim().toLowerCase();
  const lista = base.filter(r=>
    (!LD_F.vPerf || r.perf===LD_F.vPerf) &&
    (!LD_F.vJust || (r.just||"(sem justificativa)")===LD_F.vJust) &&
    (!LD_F.vReinc || (diasNss[r.loja] && diasNss[r.loja].size>=2)) &&
    (!q || [r.loja, ldNome(r.loja), r.station, r.rota, r.transp, r.sub].join(" ").toLowerCase().includes(q))
  ).sort((a,b)=> b.data.localeCompare(a.data) || a.station.localeCompare(b.station) || a.loja.localeCompare(b.loja));
  const LIM = 100;
  const vis = LD_EXP.vis ? lista.slice(0, 3000) : lista.slice(0, LIM);
  document.getElementById("ld-vis-total").innerHTML = `<b>${lista.length.toLocaleString("pt-BR")}</b> ${lista.length===1?"visita":"visitas"}`;
  const perfCls = p => p==="Full Pickup" ? "good" : p==="No Show Seller" ? "critical" : (p==="No Show 3PL" || p==="Partial Pickup") ? "warning" : "";
  document.getElementById("ld-tab-vis").innerHTML =
    '<thead><tr><th style="position:sticky; top:0; z-index:2; background:var(--surface-1); box-shadow:0 1px 0 var(--border)">Data</th><th style="position:sticky; top:0; z-index:2; background:var(--surface-1); box-shadow:0 1px 0 var(--border)">Shop ID</th><th style="position:sticky; top:0; z-index:2; background:var(--surface-1); box-shadow:0 1px 0 var(--border)">Station</th><th style="position:sticky; top:0; z-index:2; background:var(--surface-1); box-shadow:0 1px 0 var(--border)">Performance</th><th style="position:sticky; top:0; z-index:2; background:var(--surface-1); box-shadow:0 1px 0 var(--border)">Justificativa</th><th style="position:sticky; top:0; z-index:2; background:var(--surface-1); box-shadow:0 1px 0 var(--border)">Raio</th><th style="position:sticky; top:0; z-index:2; background:var(--surface-1); box-shadow:0 1px 0 var(--border)">Rota</th><th style="position:sticky; top:0; z-index:2; background:var(--surface-1); box-shadow:0 1px 0 var(--border)">Transportadora</th><th style="position:sticky; top:0; z-index:2; background:var(--surface-1); box-shadow:0 1px 0 var(--border)">Hora</th></tr></thead><tbody>'
    + (vis.map(r=>{
        const reinc = diasNss[r.loja] && diasNss[r.loja].size>=2;
        const fora = r.raio==="Fora do raio";
        return `<tr><td>${fmtDiaBR(r.data)}</td><td><b>${esc(r.loja)}</b>${reinc?' <span class="badge critical" title="No Show Seller em 2 ou mais dias do período">reincidente</span>':""}${ldCelulaNome(r.loja)}</td><td>${esc(r.station)}</td><td><span class="badge ${perfCls(r.perf)}">${esc(r.perf||"—")}</span></td><td>${esc(r.just||"—")}</td><td${fora?' style="color:var(--critical);font-weight:600"':""}>${esc(r.raio||"—")}${fora && r.dist ? " (" + esc(r.dist.replace(".",",")) + " km)" : ""}</td><td style="max-width:260px;overflow:hidden;text-overflow:ellipsis" title="${esc(r.rota)}">${esc(r.rota)}</td><td>${esc(r.transp||"—")}</td><td>${r.hora!=="" ? esc(r.hora)+"h" : ""}</td></tr>`;
      }).join("") || '<tr><td colspan="9"><div class="empty-state">Nenhuma visita nesse recorte.</div></td></tr>') + "</tbody>";
  const more = document.getElementById("ld-vis-more");
  more.style.display = lista.length > LIM ? "" : "none";
  more.textContent = LD_EXP.vis ? "− Mostrar só as " + LIM + " primeiras" : "+ Ver todas as " + lista.length.toLocaleString("pt-BR") + " visitas" + (lista.length>3000 ? " (até 3.000)" : "");
}
(function(){
  const re = ()=>{ LD_EXP.vis = false; renderLojaVisitas(); };
  document.querySelectorAll("#ld-vis-seg button").forEach(b=> b.addEventListener("click", ()=>{
    LD_F.vPerf = b.dataset.v;
    document.querySelectorAll("#ld-vis-seg button").forEach(x=>x.classList.toggle("active", x===b));
    re();
  }));
  document.getElementById("ld-vis-just").addEventListener("change", e=>{ LD_F.vJust = e.target.value; re(); });
  document.getElementById("ld-vis-reinc").addEventListener("change", e=>{ LD_F.vReinc = e.target.checked; re(); });
  document.getElementById("ld-vis-more").addEventListener("click", ()=>{ LD_EXP.vis = !LD_EXP.vis; renderLojaVisitas(); });
  let t; document.getElementById("ld-vis-busca").addEventListener("input", e=>{ clearTimeout(t); t = setTimeout(()=>{ LD_F.vBusca = e.target.value; re(); }, 200); });
})();
let CRM_LOADED = false;
let CRM_LOADING = false;
const CRM_PASSO = 200;     // linhas desenhadas por vez
const crmView = { busca:"", filtros:{}, sort:{ i:-1, dir:1 }, limite:CRM_PASSO };
const CRM_VAZIO = "\u0000vazio"; // marca interna da opção "(Vazias)" do filtro
(function(){
  if(document.getElementById("crm-style")) return;
  const st = document.createElement("style"); st.id = "crm-style";
  st.textContent = `
  .crm-wrap { max-height:68vh; overflow:auto; border:1px solid var(--grid); border-radius:6px; }
  table.crm-table { border-collapse:separate; border-spacing:0; }
  table.crm-table th { position:sticky; top:0; z-index:2; background:var(--surface-2); padding:0; border-bottom:1px solid var(--border); border-right:1px solid var(--grid); }
  table.crm-table td { border-right:1px solid var(--grid); max-width:300px; overflow:hidden; text-overflow:ellipsis; }
  table.crm-table td.crm-n, table.crm-table th.crm-n { text-align:right; color:var(--text-muted); width:1%; padding:8px 10px; cursor:default; }
  table.crm-table tbody tr:hover { cursor:default; }
  .crm-th { display:flex; align-items:center; gap:4px; }
  .crm-th-nome { flex:1; padding:8px 4px 8px 10px; }
  .crm-th-btn { border:1px solid transparent; background:transparent; color:var(--text-muted); border-radius:4px; font-size:11px; line-height:1; padding:4px 5px; margin-right:5px; cursor:pointer; font-family:inherit; }
  .crm-th-btn:hover { border-color:var(--border); color:var(--text-primary); }
  .crm-th-btn.ativo { background:var(--brand); color:var(--brand-ink); border-color:var(--brand); }
  .crm-chips { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px; }
  .crm-chips:empty { display:none; }
  .crm-chip { display:inline-flex; align-items:center; gap:6px; font-size:11.5px; padding:4px 9px; border-radius:5px; background:var(--brand-bg); color:var(--brand); font-weight:600; cursor:pointer; }
  .crm-pop { position:fixed; z-index:1000; width:270px; background:var(--surface-2); border:1px solid var(--border); border-radius:8px; box-shadow:0 8px 28px rgba(0,0,0,.18); padding:10px; font-size:12.5px; color:var(--text-primary); }
  .crm-pop-acao { padding:6px 8px; border-radius:5px; cursor:pointer; color:var(--text-secondary); }
  .crm-pop-acao:hover { background:rgba(128,128,128,.10); color:var(--text-primary); }
  .crm-pop input[type=text] { width:100%; margin:8px 0 6px; padding:7px 9px; border-radius:6px; border:1px solid var(--border); background:var(--surface-1); color:var(--text-primary); font-size:12.5px; outline:none; font-family:inherit; }
  .crm-pop-lista { max-height:230px; overflow:auto; border:1px solid var(--grid); border-radius:6px; padding:4px; }
  .crm-pop-lista label { display:flex; align-items:center; gap:7px; padding:3px 4px; border-radius:4px; cursor:pointer; white-space:nowrap; overflow:hidden; }
  .crm-pop-lista label:hover { background:rgba(128,128,128,.10); }
  .crm-pop-lista label span.v { flex:1; overflow:hidden; text-overflow:ellipsis; }
  .crm-pop-lista label span.q { color:var(--text-muted); font-size:11px; font-variant-numeric:tabular-nums; }
  .crm-pop-nota { color:var(--text-muted); font-size:11px; padding:5px 2px 0; }
  .crm-pop-rodape { display:flex; justify-content:space-between; gap:8px; margin-top:10px; }
  .crm-pop-rodape button { flex:1; padding:7px 10px; border-radius:6px; border:1px solid var(--border); background:var(--surface-1); color:var(--text-primary); font-size:12.5px; font-weight:600; cursor:pointer; font-family:inherit; }
  .crm-pop-rodape button.ok { background:var(--brand); border-color:var(--brand); color:var(--brand-ink); }
  @media (max-width: 700px){ .crm-wrap { max-height:60vh; } .crm-pop { width:calc(100vw - 24px); left:12px !important; } }
  `;
  document.head.appendChild(st);
})();
// ---- leitura de número e data em texto (pra ordenar como o Excel) ----
function crmNumero(s){
  s = String(s).trim().replace(/^R\$\s*/,"").replace(/%$/,"");
  if(!/^-?\d[\d.,]*$/.test(s)) return NaN;
  const p = s.lastIndexOf("."), v = s.lastIndexOf(",");
  if(p >= 0 && v >= 0) s = p > v ? s.replace(/,/g,"") : s.replace(/\./g,"").replace(",",".");
  else if(v >= 0) s = /^-?\d{1,3}(,\d{3})+$/.test(s) ? s.replace(/,/g,"") : s.replace(",",".");
  else if(p >= 0 && /^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g,"");
  const n = Number(s);
  return isFinite(n) ? n : NaN;
}
// devolve [a, b, ano, hora, min] de "7/10/2026 13:40" (a e b = dia/mês, na ordem em que estão) ou null
function crmDataPartes(s){
  s = String(s).trim();
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T\s]+(\d{1,2}):(\d{2}))?/);
  if(m) return { iso:true, ano:+m[1], mes:+m[2], dia:+m[3], h:+(m[4]||0), mi:+(m[5]||0) };
  m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})(?:\s+(\d{1,2}):(\d{2}))?/);
  if(m) return { iso:false, a:+m[1], b:+m[2], ano:(+m[3] < 100 ? 2000 + (+m[3]) : +m[3]), h:+(m[4]||0), mi:+(m[5]||0) };
  return null;
}
// Descobre, por coluna, se é número, data ou texto (e se a data é dia/mês ou mês/dia).
function crmDetectarTipos(){
  CRM.tipos = CRM.cols.map((_, i)=>{
    let n = 0, num = 0, dat = 0, mesPrimeiro = false, diaPrimeiro = false;
    for(let r = 0; r < CRM.rows.length && n < 300; r++){
      const v = CRM.rows[r][i]; if(v === "") continue;
      n++;
      if(!isNaN(crmNumero(v))) num++;
      else { const d = crmDataPartes(v); if(d){ dat++; if(!d.iso){ if(d.b > 12) mesPrimeiro = true; if(d.a > 12) diaPrimeiro = true; } } }
    }
    if(!n) return { t:"txt" };
    if(num / n >= 0.85) return { t:"num" };
    if(dat / n >= 0.85) return { t:"data", mesPrimeiro: mesPrimeiro && !diaPrimeiro };
    return { t:"txt" };
  });
}
// valor usado pra ordenar: número (num/data) ou null se não der pra ler
function crmChaveOrdem(v, tipo){
  if(v === "") return null;
  if(tipo.t === "num"){ const n = crmNumero(v); return isNaN(n) ? null : n; }
  if(tipo.t === "data"){
    const d = crmDataPartes(v); if(!d) return null;
    const dia = d.iso ? d.dia : (tipo.mesPrimeiro ? d.b : d.a), mes = d.iso ? d.mes : (tipo.mesPrimeiro ? d.a : d.b);
    return Date.UTC(d.ano, mes-1, dia, d.h, d.mi);
  }
  return null;
}
function crmComparar(a, b, tipo){
  if(a === b) return 0;
  if(a === "") return 1;   // vazias sempre no fim
  if(b === "") return -1;
  if(tipo.t !== "txt"){
    const ka = crmChaveOrdem(a, tipo), kb = crmChaveOrdem(b, tipo);
    if(ka !== null && kb !== null) return ka - kb;
    if(ka !== null) return -1;
    if(kb !== null) return 1;
  }
  return a.localeCompare(b, "pt-BR", { numeric:true, sensitivity:"base" });
}
// ---- filtros ----
function crmTextoBusca(row){ return row._b || (row._b = row.join(" \u0001 ").toLowerCase()); }
// linhas que passam em todos os filtros, menos o da coluna "menosCol" (pra lista de valores do filtro)
function crmFiltrar(menosCol){
  const termos = crmView.busca.toLowerCase().split(/\s+/).filter(Boolean);
  const ativos = Object.keys(crmView.filtros).map(Number).filter(i=> i !== menosCol);
  return CRM.rows.filter(row=>{
    for(const i of ativos){ if(!crmView.filtros[i].has(row[i] === "" ? CRM_VAZIO : row[i])) return false; }
    if(termos.length){ const t = crmTextoBusca(row); for(const x of termos){ if(t.indexOf(x) < 0) return false; } }
    return true;
  });
}
function crmTemFiltro(){ return !!crmView.busca || Object.keys(crmView.filtros).length > 0; }
function crmLimparFiltros(){
  crmView.busca = ""; crmView.filtros = {}; crmView.limite = CRM_PASSO;
  const b = document.getElementById("crm-busca"); if(b) b.value = "";
  crmFecharPop(); renderCrm();
}
// ---- carga ----
// A CRM é grande (~9.500 linhas × 42 colunas) e o Apps Script demora pra ler a
// planilha. Por isso: a última resposta fica guardada no navegador (IndexedDB)
// e aparece na hora; a busca nova roda em segundo plano e troca sem piscar.
const crmCacheLer = ()=> ldIdb("readonly", st=> st.get("crm")).catch(()=>null);
const crmCacheSalvar = json => ldIdb("readwrite", st=> st.put({ salvoEm: Date.now(), json }, "crm")).catch(()=>{});
function crmAplicar(json){
  const n = json.cols.length;
  CRM = {
    cols: json.cols.map((c,i)=> String(c == null || c === "" ? "Coluna " + (i+1) : c)),
    rows: json.rows.map(r=>{ const o = new Array(n); for(let i = 0; i < n; i++){ const v = r[i]; o[i] = (v == null) ? "" : String(v).trim(); } return o; }),
    atualizadoEm: json.atualizadoEm || null, aba: json.aba || "", planilha: json.planilha || ""
  };
  crmDetectarTipos();
  // filtro de coluna que não existe mais (planilha mudou): descarta
  Object.keys(crmView.filtros).forEach(i=>{ if(+i >= n) delete crmView.filtros[i]; });
  if(crmView.sort.i >= n) crmView.sort = { i:-1, dir:1 };
  CRM_LOADED = true;
  const load = document.getElementById("crm-loading"); if(load) load.style.display = "none";
  // só redesenha se a aba estiver aberta (senão desenha quando abrir)
  const sec = document.getElementById("sec-crm");
  if(sec && sec.classList.contains("active")) renderCrm();
}
async function crmCacheCarregar(){
  const c = await crmCacheLer();
  if(c && c.json && !CRM) { try{ crmAplicar(c.json); }catch(e){ console.warn("CRM cache:", e); } }
}
async function loadCrm(silencioso){
  if(CRM_LOADING) return;
  CRM_LOADING = true;
  const load = document.getElementById("crm-loading"), sub = document.getElementById("crm-subtitle");
  if(!CRM && load && !silencioso){ load.innerHTML = loaderHtml("Carregando a CRM…"); load.style.display = ""; }
  if(sub && !silencioso) sub.textContent = "— " + (CRM ? "atualizando…" : "carregando…");
  try{
    const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
    const json = await fetchViaIframe(API_URL + sep + "tipo=crm", 90000);
    if(json && json.erro) throw new Error(json.erro);
    if(!json || !Array.isArray(json.cols) || !Array.isArray(json.rows) || (json.rows.length && !Array.isArray(json.rows[0])))
      throw new Error("o Web App ainda não devolve a CRM — confira se o CrmAba.gs e o webapp.gs novos foram salvos e se uma nova versão foi publicada");
    crmAplicar(json);
    crmCacheSalvar(json);
  } catch(err){
    console.error("CRM:", err);
    if(!silencioso || !CRM){
      if(sub && document.getElementById("sec-crm").classList.contains("active")) sub.textContent = "— não foi possível " + (CRM ? "atualizar" : "carregar") + " (" + err.message + ")";
      if(load && !CRM && !silencioso) load.innerHTML = '<div class="empty-state">Não foi possível carregar a CRM agora (' + esc(err.message) + ').</div>';
    }
  } finally {
    CRM_LOADING = false;
  }
}
// ---- tabela ----
function renderCrm(){
  if(!CRM) return;
  const el = document.getElementById("crm-table"); if(!el) return;
  let rows = crmFiltrar(-1);
  const st = crmView.sort;
  if(st.i >= 0){
    const tipo = CRM.tipos[st.i];
    // vazias ficam no fim nos dois sentidos, como no Excel
    rows = rows.slice().sort((a,b)=>{ const va = a[st.i], vb = b[st.i]; if(va === "" || vb === "") return crmComparar(va, vb, tipo); return crmComparar(va, vb, tipo) * st.dir; });
  }
  const sub = document.getElementById("crm-subtitle");
  if(sub){
    const d = CRM.atualizadoEm ? new Date(CRM.atualizadoEm) : null;
    sub.textContent = "— " + (rows.length === CRM.rows.length ? sdNum(rows.length) + " linhas" : sdNum(rows.length) + " de " + sdNum(CRM.rows.length) + " linhas")
      + " · " + CRM.cols.length + " colunas"
      + (d && !isNaN(d) ? " · planilha lida às " + d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}) : "");
  }
  const chips = document.getElementById("crm-chips");
  if(chips){
    chips.innerHTML = Object.keys(crmView.filtros).map(Number).sort((a,b)=>a-b).map(i=>{
      const s = crmView.filtros[i]; const um = s.size === 1 ? [...s][0] : null;
      const txt = um !== null ? (um === CRM_VAZIO ? "(Vazias)" : um) : s.size + " valores";
      return `<span class="crm-chip" data-i="${i}" title="Tirar este filtro">${esc(CRM.cols[i])}: ${esc(txt.length > 30 ? txt.slice(0,29) + "…" : txt)} ✕</span>`;
    }).join("");
    chips.querySelectorAll(".crm-chip").forEach(c=> c.onclick = ()=>{ delete crmView.filtros[+c.dataset.i]; crmView.limite = CRM_PASSO; renderCrm(); });
  }
  const limpar = document.getElementById("crm-limpar"); if(limpar) limpar.style.visibility = crmTemFiltro() ? "visible" : "hidden";
  const vis = rows.slice(0, crmView.limite);
  const seta = i => st.i === i ? (st.dir > 0 ? " ▲" : " ▼") : "";
  const cel = (v, i)=>{
    const cls = CRM.tipos[i].t === "num" ? ' class="num"' : "";
    return v.length > 40 ? `<td${cls} title="${esc(v)}">${esc(v)}</td>` : `<td${cls}>${esc(v)}</td>`;
  };
  el.innerHTML = `<thead><tr><th class="crm-n">#</th>${CRM.cols.map((c,i)=>
      `<th data-i="${i}"><div class="crm-th"><span class="crm-th-nome" title="Clique para ordenar">${esc(c)}${seta(i)}</span><button type="button" class="crm-th-btn${crmView.filtros[i] ? " ativo" : ""}" data-i="${i}" title="Filtrar ${esc(c)}">▾</button></div></th>`).join("")}</tr></thead>
    <tbody>${vis.map((r,k)=>`<tr><td class="crm-n">${k+1}</td>${r.map(cel).join("")}</tr>`).join("")
      || `<tr><td colspan="${CRM.cols.length + 1}"><div class="empty-state">Nenhuma linha para esses filtros.</div></td></tr>`}</tbody>`;
  el.querySelectorAll(".crm-th-nome").forEach(sp=>{
    sp.onclick = ()=>{ const i = +sp.parentNode.parentNode.dataset.i; if(st.i === i) st.dir *= -1; else { st.i = i; st.dir = 1; } renderCrm(); };
  });
  el.querySelectorAll(".crm-th-btn").forEach(bt=>{
    bt.onclick = ev=>{ ev.stopPropagation(); crmAbrirPop(+bt.dataset.i, bt); };
  });
  const more = document.getElementById("crm-more");
  if(more){
    const falta = rows.length - vis.length;
    more.style.display = falta > 0 ? "" : "none";
    more.textContent = "+ Mostrar mais " + sdNum(Math.min(falta, CRM_PASSO * 5)) + " (" + sdNum(falta) + " linhas ainda não mostradas)";
    more.onclick = ()=>{ crmView.limite += CRM_PASSO * 5; renderCrm(); };
  }
}
// ---- janelinha de filtro da coluna (igual à do Excel) ----
let CRM_POP = null;
function crmFecharPop(){ if(CRM_POP){ CRM_POP.remove(); CRM_POP = null; } }
function crmAbrirPop(col, ancora){
  const mesma = CRM_POP && +CRM_POP.dataset.col === col;
  crmFecharPop();
  if(mesma) return;
  const tipo = CRM.tipos[col];
  // valores que existem nessa coluna considerando os OUTROS filtros
  const cont = new Map();
  crmFiltrar(col).forEach(r=>{ const v = r[col] === "" ? CRM_VAZIO : r[col]; cont.set(v, (cont.get(v) || 0) + 1); });
  const valores = [...cont.keys()].sort((a,b)=> crmComparar(a === CRM_VAZIO ? "" : a, b === CRM_VAZIO ? "" : b, tipo));
  const atual = crmView.filtros[col];
  const marcados = new Set(atual ? valores.filter(v=>atual.has(v)) : valores);
  const MAX = 400;
  const pop = document.createElement("div"); pop.className = "crm-pop"; pop.dataset.col = col;
  pop.innerHTML = `
    <div class="crm-pop-acao" data-ord="1">↑ Ordenar de A a Z (menor → maior)</div>
    <div class="crm-pop-acao" data-ord="-1">↓ Ordenar de Z a A (maior → menor)</div>
    <input type="text" placeholder="Procurar valor em ${esc(CRM.cols[col])}…">
    <div class="crm-pop-lista"></div>
    <div class="crm-pop-nota"></div>
    <div class="crm-pop-rodape"><button type="button" class="limpar">Limpar filtro</button><button type="button" class="ok">Aplicar</button></div>`;
  document.body.appendChild(pop); CRM_POP = pop;
  const r = ancora.getBoundingClientRect();
  pop.style.left = Math.max(8, Math.min(r.left, window.innerWidth - 278)) + "px";
  pop.style.top = Math.max(8, Math.min(r.bottom + 4, window.innerHeight - pop.offsetHeight - 8)) + "px";
  const inp = pop.querySelector("input[type=text]"), lista = pop.querySelector(".crm-pop-lista"), nota = pop.querySelector(".crm-pop-nota");
  let visiveis = valores;
  const rot = v => v === CRM_VAZIO ? "(Vazias)" : v;
  function desenhar(){
    const t = inp.value.trim().toLowerCase();
    visiveis = t ? valores.filter(v=> rot(v).toLowerCase().indexOf(t) >= 0) : valores;
    const todos = visiveis.length > 0 && visiveis.every(v=>marcados.has(v));
    lista.innerHTML = (visiveis.length ? `<label><input type="checkbox" data-todos="1" ${todos ? "checked" : ""}><span class="v"><b>(Selecionar tudo${t ? " o que apareceu" : ""})</b></span></label>` : `<div class="crm-pop-nota">Nenhum valor encontrado.</div>`)
      + visiveis.slice(0, MAX).map((v,k)=>`<label title="${esc(rot(v))}"><input type="checkbox" data-k="${k}" ${marcados.has(v) ? "checked" : ""}><span class="v">${esc(rot(v))}</span><span class="q">${sdNum(cont.get(v))}</span></label>`).join("");
    nota.textContent = visiveis.length > MAX ? "Mostrando " + MAX + " de " + sdNum(visiveis.length) + " valores — use a busca acima para achar os outros." : "";
    lista.querySelectorAll("input[type=checkbox]").forEach(cb=>{
      cb.onchange = ()=>{
        if(cb.dataset.todos){ visiveis.forEach(v=>{ if(cb.checked) marcados.add(v); else marcados.delete(v); }); desenhar(); return; }
        const v = visiveis[+cb.dataset.k]; if(cb.checked) marcados.add(v); else marcados.delete(v);
        const t2 = lista.querySelector("input[data-todos]"); if(t2) t2.checked = visiveis.every(x=>marcados.has(x));
      };
    });
  }
  function aplicar(){
    // com busca digitada vale só o que está aparecendo e marcado (como no Excel)
    const escolha = inp.value.trim() ? visiveis.filter(v=>marcados.has(v)) : valores.filter(v=>marcados.has(v));
    if(!escolha.length){ nota.textContent = "Marque pelo menos um valor."; return; }
    if(escolha.length === valores.length) delete crmView.filtros[col]; else crmView.filtros[col] = new Set(escolha);
    crmView.limite = CRM_PASSO;
    crmFecharPop(); renderCrm();
  }
  inp.oninput = desenhar;
  inp.onkeydown = ev=>{ if(ev.key === "Enter") aplicar(); };
  pop.querySelector("button.ok").onclick = aplicar;
  pop.querySelector("button.limpar").onclick = ()=>{ delete crmView.filtros[col]; crmView.limite = CRM_PASSO; crmFecharPop(); renderCrm(); };
  pop.querySelectorAll(".crm-pop-acao").forEach(a=> a.onclick = ()=>{ crmView.sort = { i:col, dir:+a.dataset.ord }; crmFecharPop(); renderCrm(); });
  pop.addEventListener("click", ev=> ev.stopPropagation());
  desenhar();
  inp.focus();
}
document.addEventListener("click", ()=> crmFecharPop());
document.addEventListener("keydown", ev=>{ if(ev.key === "Escape") crmFecharPop(); });
window.addEventListener("resize", ()=> crmFecharPop());
(function(){
  const busca = document.getElementById("crm-busca");
  let t = null;
  if(busca) busca.addEventListener("input", ()=>{ clearTimeout(t); t = setTimeout(()=>{ crmView.busca = busca.value.trim(); crmView.limite = CRM_PASSO; renderCrm(); }, 180); });
  const limpar = document.getElementById("crm-limpar"); if(limpar) limpar.addEventListener("click", crmLimparFiltros);
  const refresh = document.getElementById("crm-refresh"); if(refresh) refresh.addEventListener("click", ()=> loadCrm());
  const wrap = document.querySelector(".crm-wrap"); if(wrap) wrap.addEventListener("scroll", ()=> crmFecharPop());
})();
const themeBtn = document.getElementById("theme-toggle");
function applyTheme(t){
  document.documentElement.setAttribute("data-theme", t);
  themeBtn.textContent = t==="dark" ? "☀ Modo claro" : "◑ Modo escuro";
}
let currentTheme = "light";
themeBtn.addEventListener("click", ()=>{ currentTheme = currentTheme==="dark"?"light":"dark"; applyTheme(currentTheme); });
applyTheme(currentTheme);
loadData(true);
loadSameDay();
loadBacklogResumo();
loadMisScan();
loadBacklogAnalise();   // backlog por aging: usado na regra de criticidade do Resumo Geral
// Lead Time em segundo plano, um instante depois das cargas principais (pra
// não disputar com elas): quando a aba for aberta, já está pronto.
setTimeout(()=>{ if(!LT_BUSCOU && !LT_PENDENTE) loadLeadTime(); }, 1500);
// Alocações também em segundo plano: quando a aba for aberta, já está pronta.
setTimeout(()=>{ if(!AL_LOADED) loadAlocacoes(true); }, 3000);
setInterval(()=> loadAlocacoes(true), 30 * 60 * 1000);
// Desempenho por Loja também em segundo plano (depois das alocações, pra não disputar)
setTimeout(()=>{ if(!LD_LOADED) loadLoja(true); }, 1000);
setInterval(()=> loadLoja(true), 30 * 60 * 1000);
// Backlog Seller & PUDO em segundo plano e a cada 15 min
setTimeout(()=>{ if(!BL_LOADED) loadBacklogLoja(true); }, 7000);
setInterval(()=> loadBacklogLoja(true), 15 * 60 * 1000);
// (aba Volume Coletado saiu do menu — não busca mais essa base)
// CRM e Forecast x Coletado em segundo plano: mostram na hora a última base
// guardada no navegador e buscam a nova quieto, pra aba abrir já pronta.
crmCacheCarregar();
setTimeout(()=>{ if(!CRM_LOADING) loadCrm(true); }, 4000);
setInterval(()=>{ if(!CRM_LOADING) loadCrm(true); }, 30 * 60 * 1000);
setInterval(()=>{ if(!HIST_DIA) loadData(false); }, REFRESH_INTERVAL_MS);
setInterval(()=> loadBacklogResumo(), REFRESH_INTERVAL_MS);
setInterval(()=> loadMisScan(), 30 * 60 * 1000); // histórico de mis scan muda no máximo 1x por hora
// Pagamentos: só depois que a aba foi aberta pela 1ª vez. A base (PAG_CACHE)
// muda a cada 15 min; buscar a cada 5 garante pegar a leitura nova logo.
setInterval(()=>{ if(NF_LOADED) loadNotasFiscais(true); }, REFRESH_INTERVAL_MS);
setInterval(()=> loadSameDay(), 30 * 60 * 1000); // base de Same Day muda pouco ao longo do dia

// ==================== FORECAST x COLETADO ====================
// ?tipo=forecast (Forecast.gs) — planilha "Forecast_reg4", aba "raw".
// Uma linha por dia/station: forecast (planejado) e coletado ("total pickup";
// no dia de hoje é parcial). Aderência = coletado ÷ forecast.
// Faixas: abaixo de 90% = vermelho, 90% a 110% = dentro, acima de 110% = acima do previsto.
let FC = null, FC_LOADED = false, FC_PEND = null;
const FC_F = { ini:"", fim:"", sub:"", station:"", ordem:"pior" };
const FC_EXP = { st:false };
const FC_LIM_ST = 25, FC_FAIXA = { baixo:0.90, alto:1.10 };
function fcAdd(iso, n){ const p = iso.split("-"); return new Date(Date.UTC(+p[0], +p[1]-1, +p[2]+n)).toISOString().slice(0,10); }
function fcHoje(){ return (FC && FC.hoje) || histHoje(); }
function fcPct(c, f){ return f ? c/f : null; }
function fcPctTxt(v){ return v==null ? "—" : (v*100).toFixed(1).replace(".",",") + "%"; }
function fcCls(v){ return v==null ? "" : v < FC_FAIXA.baixo ? "critical" : v > FC_FAIXA.alto ? "warning" : "good"; }
function fcDifTxt(d){ return (d>0?"+":d<0?"−":"") + sdNum(Math.abs(d)); }
// Cache no navegador (IndexedDB): a aba abre na hora com a última base
// guardada e a nova chega em segundo plano.
const fcCacheLer = ()=> ldIdb("readonly", st=> st.get("forecast")).catch(()=>null);
const fcCacheSalvar = json => ldIdb("readwrite", st=> st.put({ salvoEm: Date.now(), json }, "forecast")).catch(()=>{});
function fcAplicar(json){
  const cols = json.cols, nc = cols.length;
  const eraUltimoDia = !FC_F.ini || (FC && fcPresetAtual()==="ontem");
  FC = { hoje: json.hoje, em: json.atualizadoEm, rows: json.rows.map(l=>{ const o = {}; for(let j = 0; j < nc; j++) o[cols[j]] = l[j]; o.fc = +o.fc||0; o.col = +o.col||0; return o; }) };
  // primeira carga, ou estava no "último dia" antigo: vai pro último dia fechado novo
  if(eraUltimoDia) fcPreset("ontem");
  FC_LOADED = true;
  document.getElementById("fc-loading").innerHTML = "";
  document.getElementById("fc-conteudo").style.display = "";
  if(document.getElementById("sec-forecast").classList.contains("active")) renderForecast();
  try{ if(typeof DATA !== "undefined" && DATA && DATA.length) renderKpis("kpi-grid", kpiCardsPrimary(CURRENT_ROWS || filtered())); }catch(e){}
}
async function fcCacheCarregar(){
  const c = await fcCacheLer();
  if(c && c.json && !FC){ try{ fcAplicar(c.json); }catch(e){ console.warn("Forecast cache:", e); } }
}
function loadForecast(silencioso){
  const box = document.getElementById("fc-loading");
  if(!silencioso && !FC_LOADED){ box.innerHTML = loaderHtml("Carregando forecast x coletado…"); document.getElementById("fc-conteudo").style.display = "none"; }
  if(FC_PEND) return FC_PEND;
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  FC_PEND = fetchViaIframe(API_URL + sep + "tipo=forecast", 90000).then(json=>{
    if(json && json.erro) throw new Error(json.erro);
    if(!json || !json.cols || !Array.isArray(json.rows)) throw new Error("resposta sem dados — confira se o Forecast.gs e a rota ?tipo=forecast do webapp.gs foram publicados");
    fcAplicar(json);
    fcCacheSalvar(json);
  }).catch(err=>{
    console.error("Forecast x Coletado:", err);
    if(!FC_LOADED){
      box.innerHTML = '<div class="empty-state">⚠ Não foi possível carregar o forecast (' + esc(err.message) + '). <a href="#" id="fc-retry">Tentar de novo</a></div>';
      const a = document.getElementById("fc-retry"); if(a) a.onclick = ev=>{ ev.preventDefault(); loadForecast(); };
    }
  }).finally(()=>{ FC_PEND = null; });
  return FC_PEND;
}
// último dia fechado = o dia antes de hoje que já tem coletado
function fcUltimoFechado(){
  const hoje = fcHoje();
  const dias = [...new Set(FC.rows.filter(r=>r.dia<hoje && r.col>0).map(r=>r.dia))].sort();
  return dias[dias.length-1] || fcAdd(hoje,-1);
}
function fcPreset(p){
  const ult = fcUltimoFechado(), hoje = fcHoje();
  if(p==="ontem"){ FC_F.ini = ult; FC_F.fim = ult; }
  else if(p==="hoje"){ FC_F.ini = hoje; FC_F.fim = hoje; }
  else if(p==="7d"){ FC_F.ini = fcAdd(ult,-6); FC_F.fim = ult; }
  else if(p==="30d"){ FC_F.ini = fcAdd(ult,-29); FC_F.fim = ult; }
  else if(p==="mes"){ FC_F.ini = ult.slice(0,8) + "01"; FC_F.fim = ult; }
  else if(p==="prox"){ FC_F.ini = hoje; FC_F.fim = fcAdd(hoje,6); }
}
function fcPresetAtual(){
  for(const p of ["ontem","hoje","7d","30d","mes","prox"]){
    const s = {ini:FC_F.ini, fim:FC_F.fim}; fcPreset(p);
    const igual = FC_F.ini===s.ini && FC_F.fim===s.fim; FC_F.ini = s.ini; FC_F.fim = s.fim;
    if(igual) return p;
  }
  return "";
}
function fcPassa(r, ignorar, semPeriodo){
  return (semPeriodo || (r.dia>=FC_F.ini && r.dia<=FC_F.fim))
    && (ignorar==="sub" || !FC_F.sub || r.sub===FC_F.sub)
    && (ignorar==="station" || !FC_F.station || r.station===FC_F.station);
}
function fcSomar(lista, chave){
  const m = {};
  lista.forEach(r=>{ const k = chave(r); const o = m[k] || (m[k] = {label:k, fc:0, col:0, sub:r.sub}); o.fc += r.fc; o.col += r.col; });
  return Object.values(m).map(o=>{ o.dif = o.col - o.fc; o.ad = fcPct(o.col, o.fc); return o; });
}
function renderForecast(){
  if(!FC) return;
  const hoje = fcHoje();
  const opcoes = (id, valores, atual, vazio) => { document.getElementById(id).innerHTML = `<option value="">${vazio}</option>` + valores.map(v=>`<option value="${esc(v)}"${v===atual?" selected":""}>${esc(v)}</option>`).join(""); };
  opcoes("fc-f-sub", [...new Set(FC.rows.map(r=>r.sub).filter(Boolean))].sort(), FC_F.sub, "Todas");
  opcoes("fc-f-station", [...new Set(FC.rows.filter(r=>fcPassa(r,"station",true)).map(r=>r.station))].sort(), FC_F.station, "Todas");
  document.getElementById("fc-f-ini").value = FC_F.ini;
  document.getElementById("fc-f-fim").value = FC_F.fim;
  const pa = fcPresetAtual();
  document.querySelectorAll("#fc-periodo button").forEach(b=>b.classList.toggle("active", b.dataset.p===pa));

  const nDias = Math.round((Date.parse(FC_F.fim) - Date.parse(FC_F.ini))/864e5) + 1;
  const per = FC_F.ini===FC_F.fim ? histRotuloDia(FC_F.ini) : fmtDiaBR(FC_F.ini) + " a " + fmtDiaBR(FC_F.fim) + " (" + nDias + " dias)";
  const temHoje = FC_F.ini<=hoje && FC_F.fim>=hoje, temFuturo = FC_F.fim>hoje;
  document.getElementById("fc-subtitle").textContent = "— " + per + (temHoje ? " · hoje ainda em andamento" : "") + (temFuturo ? " · dias futuros só têm forecast" : "");

  // aderência compara só dias fechados (hoje é parcial e o futuro não tem coletado);
  // se o período for só hoje, mostra hoje (parcial)
  const lista = FC.rows.filter(r=>fcPassa(r));
  const fechados = lista.filter(r=>r.dia<hoje);
  const soHoje = !fechados.length;
  const real = soHoje ? lista.filter(r=>r.dia===hoje) : fechados;
  const fcT = real.reduce((s,r)=>s+r.fc,0), colT = real.reduce((s,r)=>s+r.col,0);
  const ad = fcPct(colT, fcT);
  const sts = fcSomar(real, r=>r.station).filter(o=>o.fc>0);
  const abaixo = sts.filter(o=>o.ad < FC_FAIXA.baixo), acima = sts.filter(o=>o.ad > FC_FAIXA.alto);
  const fcFut = lista.filter(r=>r.dia>hoje).reduce((s,r)=>s+r.fc,0);
  const n = sdNum;
  renderKpis("fc-kpis", [
    {label:"Forecast", value:n(fcT), icon:"🎯", sub: temFuturo && fcFut ? "+ " + n(fcFut) + " previstos nos próximos dias" : "planejado no período"},
    {label:"Coletado", value:n(colT), icon:"🚚", sub: soHoje && temHoje ? "hoje até agora (parcial)" : temHoje ? "dias fechados (hoje fica de fora)" : "realizado no período"},
    {label:"Diferença", value:fcDifTxt(colT - fcT), icon:"↕", cls: colT < fcT*FC_FAIXA.baixo ? "crit" : "", sub: fcT ? (colT>=fcT?"+":"−") + Math.abs((colT/fcT-1)*100).toFixed(1).replace(".",",") + "% vs forecast" : ""},
    {label:"% Aderência", value:fcPctTxt(ad), icon:"📊", cls: ad!=null && ad < FC_FAIXA.baixo ? "crit" : ad!=null && ad > FC_FAIXA.alto ? "warn" : "", sub:"coletado ÷ forecast",
      info:"Coletado ÷ forecast no período. Dentro do previsto: entre 90% e 110%."},
    {label:"Stations abaixo de 90%", value:n(abaixo.length), icon:"🔻", cls: abaixo.length ? "crit" : "", sub: n(sts.length) + " stations com forecast"},
    {label:"Stations acima de 110%", value:n(acima.length), icon:"🔺", cls: acima.length ? "warn" : "", sub:"coletaram mais que o previsto"}
  ]);
  fcTrend();
  fcTabSub(real);
  fcTabStation(sts);
}
// barras = coletado por dia; traço = forecast. Mostra pelo menos 14 dias.
function fcTrend(){
  const el = document.getElementById("fc-chart-trend"); if(!el || !FC) return;
  const hoje = fcHoje();
  const ini = [fcAdd(FC_F.fim, -13), FC_F.ini].sort()[0];
  const porDia = {};
  FC.rows.forEach(r=>{ if(r.dia>=ini && r.dia<=FC_F.fim && fcPassa(r, null, true)){ const o = porDia[r.dia] || (porDia[r.dia] = {fc:0, col:0}); o.fc += r.fc; o.col += r.col; } });
  const dias = []; for(let d=ini; d<=FC_F.fim; d=fcAdd(d,1)) dias.push(d);
  const pts = dias.map(d=>porDia[d] || {fc:0, col:0});
  if(!pts.some(p=>p.fc||p.col)){ el.innerHTML = '<div class="empty-state">Sem dados para esse filtro.</div>'; return; }
  const W = Math.max(320, el.clientWidth || 600), H = el.clientHeight || 220;
  const m = {l:52, r:10, t:16, b:26}, iw = W-m.l-m.r, ih = H-m.t-m.b;
  const max = Math.max(...pts.map(p=>Math.max(p.fc,p.col))) * 1.1 || 1;
  const bw = iw / dias.length, gap = Math.min(6, bw*0.3);
  const y = v => m.t + ih - v/max*ih;
  const fmtK = v => v>=1e6 ? (v/1e6).toFixed(1).replace(".",",")+"M" : v>=1e3 ? Math.round(v/1e3)+"k" : String(Math.round(v));
  const ticks = [0, max/1.1/2, max/1.1].map(Math.round);
  const passoX = Math.ceil(dias.length/10);
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Coletado x forecast por dia">
    ${ticks.map(v=>`<line x1="${m.l}" x2="${W-m.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--grid)" stroke-width="1"/><text x="${m.l-8}" y="${y(v)+4}" text-anchor="end">${fmtK(v)}</text>`).join("")}
    ${dias.map((d,i)=>{
      const p = pts[i], noPer = d>=FC_F.ini && d<=FC_F.fim, x = m.l+i*bw+gap/2, w = Math.max(1,bw-gap);
      const a = fcPct(p.col, p.fc), cor = d>hoje ? "transparent" : a!=null && a < FC_FAIXA.baixo ? "var(--critical)" : "var(--brand)";
      const op = d===hoje ? 0.45 : (noPer ? 1 : 0.35);
      return `<rect class="fc-col" data-i="${i}" x="${x.toFixed(1)}" y="${y(p.col).toFixed(1)}" width="${w.toFixed(1)}" height="${(m.t+ih-y(p.col)).toFixed(1)}" rx="2" fill="${cor}" opacity="${op}"/>`
        + (p.fc ? `<line x1="${(x-1).toFixed(1)}" x2="${(x+w+1).toFixed(1)}" y1="${y(p.fc).toFixed(1)}" y2="${y(p.fc).toFixed(1)}" stroke="var(--text-primary)" stroke-width="2.5" stroke-linecap="round" opacity="${noPer?0.85:0.4}" pointer-events="none"/>` : "")
        + ((i%passoX===0 || i===dias.length-1) ? `<text x="${(x+w/2).toFixed(1)}" y="${H-6}" text-anchor="middle">${fmtDiaBR(d)}</text>` : "");
    }).join("")}
  </svg>`;
  el.querySelectorAll(".fc-col").forEach(c=>{
    const i = +c.dataset.i, d = dias[i], p = pts[i], a = fcPct(p.col, p.fc);
    c.style.cursor = "pointer";
    c.addEventListener("mousemove", ev=> sdTip(`<div class="t">${esc(histRotuloDia(d))}${d===hoje?" (parcial)":d>hoje?" (previsto)":""}</div>`
      + `<div class="r">Forecast <b>${sdNum(p.fc)}</b></div>` + (d<=hoje ? `<div class="r">Coletado <b>${sdNum(p.col)}</b></div><div class="r">Aderência <b>${fcPctTxt(a)}</b> (${fcDifTxt(p.col-p.fc)})</div>` : "")
      + `<div class="r" style="opacity:.7">clique para ver só esse dia</div>`, ev));
    c.addEventListener("mouseleave", ()=> sdTip(null));
    c.addEventListener("click", ()=>{ sdTip(null); FC_F.ini = d; FC_F.fim = d; renderForecast(); });
  });
}
function fcLinha(o, extra){
  const cls = fcCls(o.ad);
  return `<td>${sdNum(o.fc)}</td><td>${sdNum(o.col)}</td><td style="color:${o.dif<0?"var(--critical)":"var(--success-text)"};font-weight:600">${fcDifTxt(o.dif)}</td><td>${cls?`<span class="badge ${cls}">${fcPctTxt(o.ad)}</span>`:"—"}</td>${extra||""}`;
}
function fcTabSub(real){
  // mesmos dias comparados nos cards, mas com todas as sub-regionais (o clique filtra)
  const dias = new Set(real.map(r=>r.dia));
  const base = FC.rows.filter(r=>dias.has(r.dia) && fcPassa(r,"sub"));
  const subs = fcSomar(base, r=>r.sub || "—").filter(o=>o.fc>0).sort((a,b)=>a.ad-b.ad);
  const tot = fcSomar(base, ()=> "Total")[0];
  document.getElementById("fc-tab-sub").innerHTML = "<thead><tr><th>Sub-regional</th><th>Forecast</th><th>Coletado</th><th>Diferença</th><th>% Aderência</th></tr></thead><tbody>"
    + (subs.map(o=>`<tr data-sub="${esc(o.label)}" style="cursor:pointer"${o.label===FC_F.sub?' class="row-selected"':""}><td><b>${esc(o.label)}</b></td>${fcLinha(o)}</tr>`).join("") || '<tr><td colspan="5"><div class="empty-state">Sem forecast nesse recorte.</div></td></tr>')
    + (tot && subs.length > 1 ? `<tr style="border-top:2px solid var(--border)"><td><b>Total</b></td>${fcLinha(tot)}</tr>` : "") + "</tbody>";
  document.querySelectorAll("#fc-tab-sub tr[data-sub]").forEach(tr=> tr.onclick = ()=>{ FC_F.sub = FC_F.sub===tr.dataset.sub ? "" : tr.dataset.sub; FC_F.station = ""; FC_EXP.st = false; renderForecast(); });
}
function fcTabStation(sts){
  const ord = { pior:(a,b)=>a.ad-b.ad, melhor:(a,b)=>b.ad-a.ad, dif:(a,b)=>a.dif-b.dif, volume:(a,b)=>b.fc-a.fc }[FC_F.ordem] || ((a,b)=>a.ad-b.ad);
  const lista = sts.slice().sort(ord);
  const vis = FC_EXP.st ? lista : lista.slice(0, FC_LIM_ST);
  document.getElementById("fc-st-total").innerHTML = `<b>${lista.length}</b> stations`;
  document.getElementById("fc-tab-st").innerHTML = "<thead><tr><th>Station</th><th>Sub-regional</th><th>Forecast</th><th>Coletado</th><th>Diferença</th><th>% Aderência</th></tr></thead><tbody>"
    + (vis.map(o=>`<tr data-st="${esc(o.label)}" style="cursor:pointer"${o.label===FC_F.station?' class="row-selected"':""}><td><b>${esc(o.label)}</b></td><td>${esc(o.sub||"")}</td>${fcLinha(o)}</tr>`).join("") || '<tr><td colspan="6"><div class="empty-state">Sem forecast nesse recorte.</div></td></tr>') + "</tbody>";
  document.querySelectorAll("#fc-tab-st tr[data-st]").forEach(tr=> tr.onclick = ()=>{ FC_F.station = FC_F.station===tr.dataset.st ? "" : tr.dataset.st; renderForecast(); });
  const more = document.getElementById("fc-st-more");
  more.style.display = lista.length > FC_LIM_ST ? "" : "none";
  more.textContent = FC_EXP.st ? "− Mostrar só as " + FC_LIM_ST + " primeiras" : "+ Ver todas as " + lista.length + " stations";
}
(function(){
  const $ = id => document.getElementById(id);
  if(!$("fc-periodo")) return;
  $("fc-periodo").addEventListener("click", e=>{ const b = e.target.closest("button"); if(!b || !FC) return; fcPreset(b.dataset.p); renderForecast(); });
  $("fc-f-ini").addEventListener("change", e=>{ if(!e.target.value) return; FC_F.ini = e.target.value; if(FC_F.fim < FC_F.ini) FC_F.fim = FC_F.ini; renderForecast(); });
  $("fc-f-fim").addEventListener("change", e=>{ if(!e.target.value) return; FC_F.fim = e.target.value; if(FC_F.ini > FC_F.fim) FC_F.ini = FC_F.fim; renderForecast(); });
  $("fc-f-sub").addEventListener("change", e=>{ FC_F.sub = e.target.value; FC_F.station = ""; FC_EXP.st = false; renderForecast(); });
  $("fc-f-station").addEventListener("change", e=>{ FC_F.station = e.target.value; renderForecast(); });
  $("fc-ordem").addEventListener("change", e=>{ FC_F.ordem = e.target.value; renderForecast(); });
  $("fc-limpar").addEventListener("click", ()=>{ FC_F.sub = ""; FC_F.station = ""; FC_EXP.st = false; if(FC) fcPreset("ontem"); renderForecast(); });
  $("fc-st-more").addEventListener("click", ()=>{ FC_EXP.st = !FC_EXP.st; renderForecast(); });
  window.addEventListener("resize", ()=>{ if(FC_LOADED && $("sec-forecast").classList.contains("active")) fcTrend(); });
})();
setInterval(()=>{ if(FC_LOADED) loadForecast(true); }, 30 * 60 * 1000);
// em segundo plano ao abrir o painel (primeiro o cache, depois a base nova)
fcCacheCarregar();
setTimeout(()=>{ if(!FC_PEND) loadForecast(true); }, 6000);

// ==================== ANÁLISE WBR ====================
// ?tipo=wbr (WBR.gs) — aba "Base_Dados por dia_SameDay" da planilha
// "Gestão da Rotina | PUDO - ELIVAN". Uma linha por DOP/dia. Recria a aba
// ANALISE WBR da planilha: Initial Backlog e Inbound (por dia), Mis-Scan,
// Same Day e FIFO (por semana) — cada um por responsável + Top 10 DOPs.
let WBR = null, WBR_PEND = null;
const WBR_F = { reg:"__default__", resp:"", dBkl:"", dInb:"", sem:"" };
const wbrCacheLer = ()=> ldIdb("readonly", st=> st.get("wbr")).catch(()=>null);
const wbrCacheSalvar = json => ldIdb("readwrite", st=> st.put({ salvoEm: Date.now(), json }, "wbr")).catch(()=>{});
const wbrDow = iso => new Date(iso + "T12:00:00Z").getUTCDay();   // 0 = domingo
const wbrAddDias = (iso, n)=>{ const p = iso.split("-"); return new Date(Date.UTC(+p[0], +p[1]-1, +p[2]+n)).toISOString().slice(0,10); };
const wbrPct = (a, b, dec) => b ? (a/b*100).toFixed(dec||0).replace(".",",") + "%" : "—";
const wbrMin = h => { const m = /^(\d{1,2}):(\d{2})/.exec(h||""); return m ? (+m[1])*60 + (+m[2]) : null; };
const wbrHHMM = m => m==null ? "" : String(Math.floor(m/60)).padStart(2,"0") + ":" + String(m%60).padStart(2,"0");
const wbrDiaSemana = iso => ["dom","seg","ter","qua","qui","sex","sáb"][wbrDow(iso)];

function wbrAplicar(json){
  const cols = json.cols, dic = json.dic || {};
  const ix = {}; cols.forEach((c,i)=> ix[c] = i);
  const txt = (k, v) => dic[k] ? (dic[k][v] == null ? "" : dic[k][v]) : v;
  const rows = json.rows.map(r=>({
    data: r[ix.data], semana: +r[ix.semana] || 0, dop: String(r[ix.dop]),
    resp: txt("resp", r[ix.resp]) || "—", reg: txt("reg", r[ix.reg]) || "—",
    station: txt("station", r[ix.station]), nome: txt("nome", r[ix.nome]),
    bipDop: r[ix.bipDop] || "", bipDrv: r[ix.bipDrv] || "",
    bkl: +r[ix.bkl]||0, inb: +r[ix.inb]||0, inbPos: +r[ix.inbPos]||0,
    out: +r[ix.out]||0, outSd: +r[ix.outSd]||0, semFifo: +r[ix.semFifo]||0, mis: +r[ix.mis]||0
  }));
  const dias = [...new Set(rows.map(r=>r.data))].sort();
  const semanas = [...new Set(rows.map(r=>r.semana).filter(Boolean))].sort((a,b)=>a-b);
  WBR = { em: json.atualizadoEm, rows, dias, semanas,
          ultBkl: dias.filter(d=> rows.some(r=>r.data===d && r.bkl>0)).pop() || dias[dias.length-1] };
  // primeira carga, ou estava no último dia: acompanha o dia novo
  // segue a semana padrão sozinho (dia novo na base), a não ser que a semana tenha sido escolhida na mão
  const novoPadrao = String(wbrSemanaPadrao());
  if(!WBR_F.sem || !semanas.includes(+WBR_F.sem) || WBR_F.sem === WBR_F.semPadrao){ WBR_F.sem = novoPadrao; WBR_F.dBkl = ""; }
  WBR_F.semPadrao = novoPadrao;
  if(!WBR_F.dBkl) wbrDatasPadrao();
  if(WBR_F.reg === "__default__") WBR_F.reg = rows.some(r=>r.reg==="CO") ? "CO" : "";
  document.getElementById("wbr-loading").innerHTML = "";
  document.getElementById("wbr-conteudo").style.display = "";
  if(document.getElementById("sec-wbr").classList.contains("active")) renderWbr();
}
// A semana manda na aba inteira (como na ANALISE WBR da planilha):
// backlog = 1º dia da semana com backlog (a segunda) · inbound = dia útil
// anterior com inbound (o sábado antes, pulando o domingo).
function wbrDatasDaSemana(sem){
  const dias = WBR.dias.filter(d=> wbrDow(d)!==0 && WBR.rows.some(r=>r.data===d && r.semana===+sem && r.bkl>0));
  WBR_F.dBkl = dias[0] || WBR.ultBkl;
  WBR_F.dInb = wbrInbAnterior(WBR_F.dBkl);
}
function wbrDatasPadrao(){ wbrDatasDaSemana(WBR_F.sem || wbrSemanaPadrao()); }
function wbrInbAnterior(dBkl){
  const comInb = WBR.dias.filter(d=> d < dBkl && wbrDow(d) !== 0 && WBR.rows.some(r=>r.data===d && r.inb>0));
  return comInb.pop() || dBkl;
}
// Semana padrão = semana do último dia com backlog na base (ex.: seg 16/11 → backlog 16/11 e
// inbound do sábado 14/11). Se a semana nova ainda não tem backlog, ultBkl fica no último dia
// com dados e o painel continua na semana anterior (não abre zerado).
function wbrSemanaPadrao(){
  const d = WBR.ultBkl; if(!d) return "";
  return (WBR.rows.find(r=>r.data===d) || {}).semana || "";
}
async function wbrCacheCarregar(){
  const c = await wbrCacheLer();
  if(c && c.json && !WBR){ try{ wbrAplicar(c.json); }catch(e){ console.warn("WBR cache:", e); } }
}
function loadWbr(silencioso){
  const box = document.getElementById("wbr-loading");
  if(!silencioso && !WBR){ box.innerHTML = loaderHtml("Carregando a Análise WBR…"); document.getElementById("wbr-conteudo").style.display = "none"; }
  if(WBR_PEND) return WBR_PEND;
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  WBR_PEND = fetchViaIframe(API_URL + sep + "tipo=wbr", 120000).then(json=>{
    if(json && json.erro) throw new Error(json.erro);
    if(!json || !json.cols || !Array.isArray(json.rows)) throw new Error("resposta sem dados — confira se o WBR.gs e a rota ?tipo=wbr do webapp.gs foram publicados");
    wbrAplicar(json);
    wbrCacheSalvar(json);
    loadWbrJust();
  }).catch(err=>{
    console.error("Análise WBR:", err);
    if(!WBR && !silencioso){
      box.innerHTML = '<div class="empty-state">⚠ Não foi possível carregar a Análise WBR (' + esc(err.message) + '). <a href="#" id="wbr-retry">Tentar de novo</a></div>';
      const a = document.getElementById("wbr-retry"); if(a) a.onclick = ev=>{ ev.preventDefault(); loadWbr(); };
    }
  }).finally(()=>{ WBR_PEND = null; });
  return WBR_PEND;
}

// ---- contas ----
function wbrEscopo(comResp){
  return WBR.rows.filter(r=> (!WBR_F.reg || r.reg===WBR_F.reg) && (!comResp || !WBR_F.resp || r.resp===WBR_F.resp));
}
function wbrSomar(lista, chave, valor){
  const m = new Map();
  lista.forEach(r=>{ const k = chave(r); const v = valor(r); if(!v) return; const o = m.get(k) || {k, v:0, r}; o.v += v; m.set(k, o); });
  return [...m.values()].sort((a,b)=> b.v - a.v);
}
const wbrForaSd = r => Math.max(0, r.out - r.outSd);
function wbrDopTxt(r){ return `<b>${esc(r.dop)}</b>${r.nome ? " - " + esc(r.nome) : ""}<div class="alert-sub">${esc(r.station||"")} · ${esc(r.resp)}</div>`; }

// tabela "por responsável": valor, % do total, % acumulado
// ---- justificativas por analista (WBR) ----
// Cada analista escreve o porquê do número dele em cada indicador. Fica salvo na
// aba WBR_JUSTIFICATIVAS (WbrJust.gs, rotas ?tipo=wbrjust e ?tipo=wbrjustsalvar).
// Chave = indicador | período (dia ou semana) | sub-regional | responsável.
let WBR_JUST = {}, WBR_JUST_PEND = null;
const WBR_JUST_MAX = 600;
const wbrJustChave = (ind, per, resp) => [ind, per, WBR_F.reg || "", resp].join("|");
function loadWbrJust(){
  if(WBR_JUST_PEND) return WBR_JUST_PEND;
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  WBR_JUST_PEND = fetchViaIframe(API_URL + sep + "tipo=wbrjust", 60000).then(json=>{
    if(json && json.erro) throw new Error(json.erro);
    const m = {}; (json && json.itens || []).forEach(o=> m[o.chave] = o);
    WBR_JUST = m;
    if(document.getElementById("sec-wbr").classList.contains("active")) renderWbr();
  }).catch(err=> console.warn("Justificativas WBR:", err)).finally(()=>{ WBR_JUST_PEND = null; });
  return WBR_JUST_PEND;
}
function salvarWbrJust(o, texto){
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  const q = ["chave","ind","per","sub","resp"].map(k=> k + "=" + encodeURIComponent(o[k])).join("&") + "&texto=" + encodeURIComponent(texto);
  return fetchViaIframe(API_URL + sep + "tipo=wbrjustsalvar&" + q, 60000).then(json=>{
    if(json && json.erro) throw new Error(json.erro);
    if(json && json.item && json.item.texto) WBR_JUST[o.chave] = json.item; else delete WBR_JUST[o.chave];
  });
}
// coluna "Justificativa" da tabela por responsável
function wbrJustCel(ind, per, resp){
  const ch = wbrJustChave(ind, per, resp), j = WBR_JUST[ch];
  const prev = j ? esc(j.texto.length > 38 ? j.texto.slice(0,38) + "…" : j.texto) : "";
  return `<td class="wbr-just-td"><button type="button" class="wbr-just${j?" tem":""}" data-ch="${esc(ch)}" data-ind="${esc(ind)}" data-per="${esc(per)}" data-resp="${esc(resp)}">${j ? "💬 " + prev : "＋ justificar"}</button></td>`;
}
// ---- análise automática (base para a justificativa) ----
// Lê os números do próprio analista no período e aponta de onde veio o resultado:
// DOPs que concentram, pior dia, dias sem coleta, coleta parcial, inbound depois
// da última coleta e DOP bipando depois do motorista.
function wbrAnalise(ind, per, resp){
  const base = WBR.rows.filter(r=> (!WBR_F.reg || r.reg===WBR_F.reg) && r.resp===resp);
  const semanal = /^W/.test(per), sem = semanal ? +per.slice(1) : 0;
  const R = semanal ? base.filter(r=>r.semana===sem) : base.filter(r=>r.data===per);
  const semAnt = semanal ? WBR.semanas.filter(w=>w<sem).pop() : 0;
  const Rant = semAnt ? base.filter(r=>r.semana===semAnt) : [];
  const soma = (l, f) => l.reduce((t,r)=>t+f(r),0);
  const pct = (a,b,d) => b ? (a/b*100).toFixed(d==null?1:d).replace(".",",") + "%" : "—";
  const nomeDop = r => r.dop + (r.nome ? " " + String(r.nome).split(/\s+/).filter(w=> /[A-Za-zÀ-ú]/.test(w)).slice(0,3).join(" ") : "");
  const dia = d => wbrDiaSemana(d) + " " + fmtDiaBR(d);
  const porDop = f => wbrSomar(R, r=>r.dop, f);
  const porDia = f => wbrSomar(R, r=>r.data, f);
  const b = [];   // frases
  const topTxt = (top, tot, extra) => {
    const t3 = top.slice(0,3), s3 = t3.reduce((t,o)=>t+o.v,0);
    if(!t3.length) return;
    b.push((t3.length===1 ? "1 DOP concentra " : t3.length + " DOPs concentram ") + pct(s3,tot,0) + ": "
      + t3.map(o=> nomeDop(o.r) + " (" + sdNum(o.v) + (extra ? extra(o) : "") + ")").join(", ") + ".");
    return t3;
  };
  const semColeta = dop => R.filter(r=>r.dop===dop && !r.out && r.bkl>0).map(r=>r.data).sort();
  const bipTarde = dop => R.filter(r=>r.dop===dop && wbrMin(r.bipDop)!=null && wbrMin(r.bipDrv)!=null && wbrMin(r.bipDop) > wbrMin(r.bipDrv))
                          .map(r=> wbrMin(r.bipDop) - wbrMin(r.bipDrv));
  const outDop = dop => soma(R.filter(r=>r.dop===dop), r=>r.out);

  if(ind === "fifo"){
    const tot = soma(R, r=>r.semFifo), out = soma(R, r=>r.out);
    if(!tot) return { frases:["Nenhum pacote fora do FIFO na semana. 🎉"], texto:"" };
    const ant = Rant.length ? pct(soma(Rant,r=>r.semFifo), soma(Rant,r=>r.out)) : "";
    b.push(sdNum(tot) + " pacotes saíram fora do FIFO (" + pct(tot,out) + " do outbound da semana)" + (ant ? "; na semana anterior foi " + ant : "") + ".");
    const t3 = topTxt(porDop(r=>r.semFifo), tot, o=> " · " + pct(o.v, outDop(o.k)) + " do outbound dele");
    const pd = porDia(r=>r.semFifo)[0]; if(pd) b.push("Pior dia: " + dia(pd.k) + " com " + sdNum(pd.v) + ".");
    (t3||[]).forEach(o=>{
      const sc = semColeta(o.k);
      if(sc.length) b.push(nomeDop(o.r) + ": " + sc.length + (sc.length===1?" dia":" dias") + " sem coleta com pacote no DOP (" + sc.map(fmtDiaBR).join(", ") + ") — os mais antigos ficaram para trás.");
      const L = R.filter(r=>r.dop===o.k && r.bkl>0), mb = L.length ? soma(L,r=>r.bkl)/L.length : 0, mo = L.length ? soma(L,r=>r.out)/L.length : 0;
      if(mb && mo && mo < mb*0.8) b.push(nomeDop(o.r) + ": coleta parcial — backlog médio de " + sdNum(mb) + "/dia e coleta média de " + sdNum(mo) + ".");
    });
  } else if(ind === "sd"){
    const tot = soma(R, wbrForaSd), out = soma(R, r=>r.out);
    if(!tot) return { frases:["Todo o outbound saiu no Same Day. 🎉"], texto:"" };
    const ant = Rant.length ? pct(soma(Rant,wbrForaSd), soma(Rant,r=>r.out)) : "";
    b.push(sdNum(tot) + " pacotes fora do Same Day (" + pct(tot,out) + " do outbound)" + (ant ? "; na semana anterior foi " + ant : "") + ".");
    const pos = soma(R, r=>r.inbPos);
    if(pos) b.push(sdNum(pos) + " pacotes chegaram ao DOP depois da última coleta FM" + (pos < tot ? " (" + pct(pos,tot,0) + " do fora do Same Day)" : "") + " — esses não tinham como sair no mesmo dia.");
    const t3 = topTxt(porDop(wbrForaSd), tot, o=> " · " + pct(o.v, outDop(o.k)) + " do outbound dele");
    const pd = porDia(wbrForaSd)[0]; if(pd) b.push("Pior dia: " + dia(pd.k) + " com " + sdNum(pd.v) + ".");
    (t3||[]).forEach(o=>{
      const bt = bipTarde(o.k);
      if(bt.length) b.push(nomeDop(o.r) + ": DOP bipou depois do motorista em " + bt.length + (bt.length===1?" dia":" dias") + " (até " + wbrHHMM(Math.max(...bt)) + " depois).");
      const sc = semColeta(o.k);
      if(sc.length) b.push(nomeDop(o.r) + ": sem coleta em " + sc.map(fmtDiaBR).join(", ") + ".");
    });
  } else if(ind === "mis"){
    const tot = soma(R, r=>r.mis);
    if(!tot) return { frases:["Nenhum mis scan na semana. 🎉"], texto:"" };
    const ant = Rant.length ? soma(Rant, r=>r.mis) : null;
    b.push(sdNum(tot) + " pacotes com mis scan" + (ant!=null ? " (semana anterior: " + sdNum(ant) + ")" : "") + ".");
    topTxt(porDop(r=>r.mis), tot);
    const pd = porDia(r=>r.mis)[0]; if(pd) b.push("Pior dia: " + dia(pd.k) + " com " + sdNum(pd.v) + ".");
  } else if(ind === "bkl"){
    const tot = soma(R, r=>r.bkl);
    if(!tot) return { frases:["Sem backlog no início do dia. 🎉"], texto:"" };
    b.push(sdNum(tot) + " pacotes no início do dia em " + R.filter(r=>r.bkl>0).length + " DOPs.");
    const t3 = topTxt(porDop(r=>r.bkl), tot);
    // dia útil anterior: quem ficou sem coleta
    const ant = WBR.dias.filter(d=> d < per && wbrDow(d)!==0).pop();
    if(ant && t3){
      const sc = t3.filter(o=> base.some(r=>r.dop===o.k && r.data===ant && !r.out && (r.bkl>0||r.inb>0)));
      if(sc.length) b.push("Sem coleta em " + dia(ant) + ": " + sc.map(o=>nomeDop(o.r)).join(", ") + ".");
      t3.forEach(o=>{ const p = base.find(r=>r.dop===o.k && r.data===ant); if(p && p.inbPos) b.push(nomeDop(o.r) + ": " + sdNum(p.inbPos) + " pacotes entraram depois da última coleta em " + dia(ant) + "."); });
    }
  } else if(ind === "inb"){
    const tot = soma(R, r=>r.inb), pos = soma(R, r=>r.inbPos);
    if(!tot) return { frases:["Sem inbound nesse dia."], texto:"" };
    b.push(sdNum(tot) + " pacotes de inbound em " + R.filter(r=>r.inb>0).length + " DOPs" + (pos ? "; " + sdNum(pos) + " (" + pct(pos,tot,0) + ") entraram depois da última coleta" : "") + ".");
    topTxt(porDop(r=>r.inb), tot);
  }
  // texto sugerido: frases inteiras até ~480 caracteres (sobra espaço pro analista completar)
  let texto = "";
  for(const f of b){ if((texto + " " + f).trim().length > 480) break; texto = (texto + " " + f).trim(); }
  return { frases: b, texto };
}

function wbrJustTip(j, ev, an){
  if(!j){ if(!an || !an.frases.length){ sdTip(null); return; }
    sdTip(`<div class="t">📊 Análise automática</div><ul style="margin:4px 0 2px 16px;padding:0;max-width:340px;color:var(--text-primary)">${an.frases.slice(0,4).map(f=>`<li style="margin:2px 0">${esc(f)}</li>`).join("")}</ul><div style="font-size:11px;color:var(--text-secondary)">clique para justificar</div>`, ev); return; }
  const quando = j.em ? new Date(j.em).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}) : "";
  sdTip(`<div class="t">Justificativa · ${esc(j.resp)}</div><div style="max-width:320px;white-space:pre-wrap;color:var(--text-primary);margin:4px 0">${esc(j.texto)}</div><div style="font-size:11px;color:var(--text-secondary)">${esc(j.autor||"")}${j.autor&&quando?" · ":""}${quando}</div>`, ev);
}
const WBR_IND_NOME = { bkl:"Initial Backlog", inb:"Inbound", mis:"Mis-Scan", sd:"Same Day", fifo:"FIFO", loss:"Losses" };
function wbrJustAbrir(btn){
  sdTip(null);
  const o = { chave: btn.dataset.ch, ind: btn.dataset.ind, per: btn.dataset.per, sub: WBR_F.reg || "", resp: btn.dataset.resp };
  const j = WBR_JUST[o.chave];
  const an = wbrAnalise(o.ind, o.per, o.resp);
  const perTxt = /^W/.test(o.per) ? "Week " + o.per.slice(1) : wbrDiaSemana(o.per) + " " + fmtDiaBR(o.per);
  const fundo = document.createElement("div");
  fundo.className = "wbr-modal-fundo";
  fundo.innerHTML = `<div class="wbr-modal" role="dialog">
    <div class="wbr-modal-tit">Justificativa · ${esc(WBR_IND_NOME[o.ind]||o.ind)}</div>
    <div class="wbr-modal-sub">${esc(o.resp)} · ${esc(perTxt)}${o.sub ? " · " + esc(o.sub) : ""}</div>
    ${an.frases.length ? `<div class="wbr-an"><div class="wbr-an-tit">📊 Análise automática <button type="button" class="theme-btn wbr-usar">Usar no texto</button></div><ul>${an.frases.map(f=>`<li>${esc(f)}</li>`).join("")}</ul></div>` : ""}
    <textarea maxlength="${WBR_JUST_MAX}" placeholder="Por que o número ficou assim? Ex.: DOP 8144 sem coleta na sexta por falta de veículo; rota extra programada para hoje.">${esc(j ? j.texto : "")}</textarea>
    <div class="wbr-modal-rodape"><span class="wbr-modal-cont"></span>
      <span style="flex:1"></span>
      ${j ? '<button type="button" class="theme-btn wbr-apagar">Apagar</button>' : ""}
      <button type="button" class="theme-btn wbr-cancelar">Cancelar</button>
      <button type="button" class="theme-btn wbr-salvar" style="background:var(--accent,#ee4d2d);color:#fff;border-color:transparent">Salvar</button></div>
    ${j && j.autor ? `<div class="wbr-modal-sub" style="margin-top:8px">Última edição: ${esc(j.autor)} · ${j.em ? new Date(j.em).toLocaleString("pt-BR") : ""}</div>` : ""}
  </div>`;
  document.body.appendChild(fundo);
  const ta = fundo.querySelector("textarea"), cont = fundo.querySelector(".wbr-modal-cont");
  const conta = ()=> cont.textContent = ta.value.length + "/" + WBR_JUST_MAX;
  ta.addEventListener("input", conta); conta(); ta.focus();
  const us = fundo.querySelector(".wbr-usar"); if(us) us.onclick = ()=>{ ta.value = (ta.value.trim() ? ta.value.trim() + "\n" : "") + an.texto; ta.value = ta.value.slice(0, WBR_JUST_MAX); conta(); ta.focus(); };
  const fechar = ()=> fundo.remove();
  fundo.addEventListener("click", e=>{ if(e.target === fundo) fechar(); });
  fundo.querySelector(".wbr-cancelar").onclick = fechar;
  const gravar = texto=>{
    const b = fundo.querySelector(".wbr-salvar"); b.disabled = true; b.textContent = "Salvando…";
    salvarWbrJust(o, texto).then(()=>{ fechar(); renderWbr(); })
      .catch(err=>{ b.disabled = false; b.textContent = "Salvar"; cont.textContent = "⚠ não salvou: " + err.message; });
  };
  fundo.querySelector(".wbr-salvar").onclick = ()=> gravar(ta.value.trim());
  const ap = fundo.querySelector(".wbr-apagar"); if(ap) ap.onclick = ()=> gravar("");
}
function wbrJustLigar(){
  document.querySelectorAll("#sec-wbr .wbr-just").forEach(b=>{
    b.onclick = e=>{ e.stopPropagation(); wbrJustAbrir(b); };
    b.onmousemove = e=>{ const j = WBR_JUST[b.dataset.ch]; if(!j && !b._an) b._an = wbrAnalise(b.dataset.ind, b.dataset.per, b.dataset.resp); wbrJustTip(j, e, b._an); };
    b.onmouseleave = ()=> sdTip(null);
  });
}
(function(){
  const st = document.createElement("style");
  st.textContent = `
  .wbr-just{border:1px dashed var(--border);background:transparent;color:var(--text-secondary);border-radius:6px;padding:3px 8px;font-size:11.5px;cursor:pointer;max-width:170px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}
  .wbr-just:hover{border-color:var(--accent,#ee4d2d);color:var(--accent,#ee4d2d)}
  .wbr-just.tem{border-style:solid;border-color:#f6c3b5;background:#fff4f0;color:#b23a1d}
  .wbr-modal-fundo{position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:100;display:flex;align-items:center;justify-content:center}
  .wbr-modal{background:var(--surface,#fff);color:var(--text-primary);border-radius:12px;padding:18px 20px;width:min(520px,92vw);box-shadow:0 12px 40px rgba(0,0,0,.25)}
  .wbr-modal-tit{font-weight:700;font-size:15px}
  .st-th-sel{font:inherit;font-weight:600;font-size:12px;color:inherit;background:transparent;border:1px dashed var(--border);border-radius:6px;padding:3px 4px;max-width:210px;cursor:pointer}
  .wbr-modal-sub{font-size:12px;color:var(--text-secondary);margin-top:2px}
  .wbr-modal textarea{width:100%;box-sizing:border-box;min-height:130px;margin-top:12px;padding:10px;border:1px solid var(--border);border-radius:8px;font:inherit;font-size:13px;background:var(--surface-2,#fafafa);color:var(--text-primary);resize:vertical}
  .wbr-modal-rodape{display:flex;gap:8px;align-items:center;margin-top:10px}
  .wbr-modal-cont{font-size:11px;color:var(--text-secondary)}
  .wbr-modal{width:min(620px,94vw)}
  .wbr-an{margin-top:12px;background:var(--surface-2,#f7f7f7);border:1px solid var(--border);border-radius:8px;padding:10px 12px;font-size:12.5px;max-height:220px;overflow:auto}
  .wbr-an-tit{display:flex;align-items:center;justify-content:space-between;font-weight:700;margin-bottom:4px}
  .wbr-an-tit .theme-btn{font-size:11.5px;padding:3px 10px}
  .wbr-an ul{margin:0 0 0 16px;padding:0}.wbr-an li{margin:3px 0}`;
  document.head.appendChild(st);
})();

function wbrTabResp(lista, rotulo, ind, per){
  const tot = lista.reduce((t,o)=>t+o.v,0);
  if(!tot) return '<div class="empty-state">Sem dados para esse período.</div>';
  let acum = 0;
  return `<div class="table-wrap"><table class="data"><thead><tr><th>Responsável</th><th>${rotulo}</th><th>% do total</th><th>% acumulado</th>${ind ? "<th>Justificativa</th>" : ""}</tr></thead><tbody>`
    + lista.map(o=>{ acum += o.v; const sel = WBR_F.resp===o.k;
        return `<tr class="wbr-resp${sel?" sel":""}" data-resp="${esc(o.k)}" style="cursor:pointer${sel?";background:var(--accent-soft, #fdece8)":""}" title="Clique para filtrar este responsável"><td><b>${esc(o.k)}</b></td><td>${sdNum(o.v)}</td><td>${wbrPct(o.v,tot)}</td><td>${wbrPct(acum,tot)}</td>${ind ? wbrJustCel(ind, per, o.k) : ""}</tr>`; }).join("")
    + `<tr style="font-weight:700"><td>Total</td><td>${sdNum(tot)}</td><td>100%</td><td></td>${ind ? "<td></td>" : ""}</tr></tbody></table></div>`;
}
// rodapé dos Top 10: total top 10 · % do top 10 · total do escopo
function wbrRodape(top, totEscopo, rotulo){
  const t10 = top.reduce((t,o)=>t+o.v,0);
  return `<div style="display:flex;gap:18px;flex-wrap:wrap;margin-top:8px;font-size:13px">
    <span>Total ${rotulo} Top 10: <b>${sdNum(t10)}</b></span>
    <span>% do total no Top 10: <b>${wbrPct(t10, totEscopo)}</b></span>
    <span>Total ${WBR_F.resp ? "do analista" : "da seleção"}: <b>${sdNum(totEscopo)}</b></span></div>`;
}
function wbrCard(id, titulo, sub, corpo){
  document.getElementById(id).innerHTML = `<div class="card-head"><div class="card-title">${titulo}</div><div class="sd-hint">${sub}</div></div>${corpo}`;
}

// ---- 6) Losses da semana fechada anterior (mesma semana do Mis-Scan/Same Day/FIFO) ----
// Usa a base da aba Losses (?tipo=losses). A semana vai de segunda a domingo,
// porque perda pode ser registrada em qualquer dia. Sub-regional e responsável
// seguem os filtros do topo da WBR (responsável = analista da base de Losses).
let WBR_LS_PEDIDO = false;
function wbrLosses(semFech, diasFech){
  const id = "wbr-card-loss";
  if(!document.getElementById(id)) return;
  if(!LS){
    wbrCard(id, "📉 Losses", "Week " + semFech, WBR_LS_PEDIDO === "erro"
      ? '<div class="empty-state">⚠ Não consegui carregar os losses agora. Abra a aba Losses para tentar de novo.</div>'
      : '<div class="empty-state">Carregando os pacotes perdidos…</div>');
    if(!WBR_LS_PEDIDO){ WBR_LS_PEDIDO = true; Promise.resolve(loadLosses(true)).then(()=>{ if(!LS) WBR_LS_PEDIDO = "erro"; if(document.getElementById("sec-wbr").classList.contains("active")) renderWbr(); }); }
    return;
  }
  const ref = diasFech[0] || WBR_F.dBkl;
  const seg = wbrAddDias(ref, -((wbrDow(ref)+6)%7)), dom = wbrAddDias(seg, 6);
  const rot = "Week " + semFech + " · " + fmtDiaBR(seg) + " a " + fmtDiaBR(dom);
  const reg = LS.rows.filter(r=> r.data >= seg && r.data <= dom && (!WBR_F.reg || r.sub===WBR_F.reg));
  const esc_ = reg.filter(r=> !WBR_F.resp || r.analista===WBR_F.resp);
  const porResp = lsAgrupar(reg, r=>r.analista).map(g=>({k:g.k, v:g.n})).sort((a,b)=>b.v-a.v);
  const valorResp = new Map(lsAgrupar(reg, r=>r.analista).map(g=>[g.k, g.v]));
  const top = lsAgrupar(esc_, r=>r.dop).sort((a,b)=>b.n-a.n || b.v-a.v).slice(0,10);
  const totN = esc_.length, totV = esc_.reduce((t,r)=>t+r.cogs,0);
  if(!porResp.length){ wbrCard(id, "📉 Losses", rot, '<div class="empty-state">Nenhum pacote perdido nessa semana. 🎉</div>'); return; }
  // tabela por responsável no mesmo formato dos outros quadros, com a coluna de valor
  let acum = 0; const tot = porResp.reduce((t,o)=>t+o.v,0);
  const tabResp = `<div class="table-wrap"><table class="data"><thead><tr><th>Responsável</th><th>Pacotes perdidos</th><th>Valor (COGS)</th><th>% do total</th><th>% acumulado</th><th>Justificativa</th></tr></thead><tbody>`
    + porResp.map(o=>{ acum += o.v; const sel = WBR_F.resp===o.k;
        return `<tr class="wbr-resp${sel?" sel":""}" data-resp="${esc(o.k)}" style="cursor:pointer${sel?";background:var(--accent-soft, #fdece8)":""}" title="Clique para filtrar este responsável"><td><b>${esc(o.k)}</b></td><td>${sdNum(o.v)}</td><td>${lsBRL(valorResp.get(o.k))}</td><td>${wbrPct(o.v,tot)}</td><td>${wbrPct(acum,tot)}</td>${wbrJustCel("loss", "W" + semFech, o.k)}</tr>`; }).join("")
    + `<tr style="font-weight:700"><td>Total</td><td>${sdNum(tot)}</td><td>${lsBRL(reg.reduce((t,r)=>t+r.cogs,0))}</td><td>100%</td><td></td><td></td></tr></tbody></table></div>`;
  const tabTop = top.length ? `<div class="table-wrap"><table class="data"><thead><tr><th>DOP</th><th>Pacotes perdidos</th><th>Valor</th><th>Canais</th><th>Última perda</th></tr></thead><tbody>`
    + top.map(g=>`<tr><td><b>${esc(g.k)}</b>${g.r.nome ? " - " + esc(g.r.nome) : ""}<div class="alert-sub">${esc(g.r.station||"")} · ${esc(g.r.analista)}</div></td><td><b style="color:var(--critical)">${sdNum(g.n)}</b></td><td>${lsBRL(g.v)}</td><td>${lsCanais(g)}</td><td>${fmtDiaBR(g.ult)}</td></tr>`).join("")
    + `</tbody></table></div>` : '<div class="empty-state">Nenhum pacote perdido nesse recorte. 🎉</div>';
  const t10 = top.reduce((t,g)=>t+g.n,0);
  const rodape = `<div style="display:flex;gap:18px;flex-wrap:wrap;margin-top:8px;font-size:13px">
    <span>Total perdido Top 10: <b>${sdNum(t10)}</b></span>
    <span>% do total no Top 10: <b>${wbrPct(t10, totN)}</b></span>
    <span>Total ${WBR_F.resp ? "do analista" : "da seleção"}: <b>${sdNum(totN)}</b> · <b>${lsBRL(totV)}</b></span></div>`;
  wbrCard(id, "📉 Losses", rot, tabResp + `<div class="card-title" style="margin:14px 0 6px;font-size:13px">DOPs com mais pacotes perdidos</div>` + tabTop + (top.length ? rodape : ""));
}

function renderWbr(){
  if(!WBR) return;
  const F = WBR_F;
  // filtros
  const regs = [...new Set(WBR.rows.map(r=>r.reg))].filter(x=>x && x!=="—").sort();
  const respsReg = [...new Set(WBR.rows.filter(r=>!F.reg || r.reg===F.reg).map(r=>r.resp))].filter(x=>x && x!=="—").sort((a,b)=>a.localeCompare(b,"pt-BR"));
  if(F.resp && !respsReg.includes(F.resp)) F.resp = "";
  const opt = (id, vals, atual, vazio, rot) => { document.getElementById(id).innerHTML = `<option value="">${vazio}</option>` + vals.map(v=>`<option value="${esc(v)}"${String(v)===String(atual)?" selected":""}>${esc(rot ? rot(v) : v)}</option>`).join(""); };
  opt("wbr-f-reg", regs, F.reg, "Todas");
  opt("wbr-f-resp", respsReg, F.resp, "Todos");
  const semSel = document.getElementById("wbr-f-sem");
  semSel.innerHTML = WBR.semanas.slice().reverse().map(w=>`<option value="${w}"${String(w)===String(F.sem)?" selected":""}>Week ${w}</option>`).join("");
  ["wbr-f-dbkl","wbr-f-dinb"].forEach(id=>{ const el = document.getElementById(id); el.min = WBR.dias[0]; el.max = WBR.dias[WBR.dias.length-1]; });
  document.getElementById("wbr-f-dbkl").value = F.dBkl;
  document.getElementById("wbr-f-dinb").value = F.dInb;
  const em = WBR.em ? new Date(WBR.em) : null;
  document.getElementById("wbr-subtitle").textContent = "— " + (F.reg || "todas as regionais") + (F.resp ? " · " + F.resp : "")
    + (em && !isNaN(em) ? " · base lida às " + em.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}) : "");

  const reg = wbrEscopo(false), esc_ = wbrEscopo(true);   // reg = sem filtro de responsável
  const sem = +F.sem;
  // domingos entre o dia do inbound e o do backlog (ex.: inbound sáb, backlog seg)
  const domingos = []; for(let d = wbrAddDias(F.dInb,1); d < F.dBkl; d = wbrAddDias(d,1)) if(wbrDow(d)===0) domingos.push(d);
  const porDop = (lista, campo) => { const m = new Map(); lista.forEach(r=> m.set(r.dop, (m.get(r.dop)||0) + r[campo])); return m; };
  const inbDia = esc_.filter(r=>r.data===F.dInb);
  const inbPosDop = porDop(inbDia, "inbPos");
  const inbDomDop = porDop(esc_.filter(r=>domingos.includes(r.data)), "inb");
  const linhaInb = new Map(); inbDia.forEach(r=> linhaInb.set(r.dop, r));

  // 1) Initial Backlog
  const bklDia = r => r.data===F.dBkl ? r.bkl : 0;
  const bklTop = wbrSomar(esc_, r=>r.dop, bklDia).slice(0,10);
  const bklTot = esc_.reduce((t,r)=>t+bklDia(r),0);
  wbrCard("wbr-card-bkl", "📦 Initial Backlog", "backlog início do dia · " + wbrDiaSemana(F.dBkl) + " " + fmtDiaBR(F.dBkl),
    wbrTabResp(wbrSomar(reg, r=>r.resp, bklDia), "Backlog início do dia", "bkl", F.dBkl)
    + `<div class="card-title" style="margin:14px 0 6px;font-size:13px">Top 10 DOPs backlog</div>`
    + (bklTop.length ? `<div class="table-wrap"><table class="data"><thead><tr><th>DOP</th><th>Backlog início do dia</th><th>% do total</th><th title="Inbound depois da última coleta FM no dia do inbound ÷ backlog">% inbound após última coleta</th><th title="Inbound do domingo entre as duas datas ÷ backlog">% inbound domingo/backlog</th></tr></thead><tbody>`
      + bklTop.map(o=>`<tr><td>${wbrDopTxt(o.r)}</td><td><b>${sdNum(o.v)}</b></td><td>${wbrPct(o.v,bklTot)}</td><td>${wbrPct(inbPosDop.get(o.k)||0, o.v, 2)}</td><td>${domingos.length ? wbrPct(inbDomDop.get(o.k)||0, o.v, 2) : "—"}</td></tr>`).join("")
      + `</tbody></table></div>` + wbrRodape(bklTop, bklTot, "backlog") : '<div class="empty-state">Sem backlog nesse dia.</div>'));

  // 2) Inbound
  const inbV = r => r.data===F.dInb ? r.inb : 0;
  wbrCard("wbr-card-inb", "📥 Inbound", "volume inbound · " + wbrDiaSemana(F.dInb) + " " + fmtDiaBR(F.dInb),
    wbrTabResp(wbrSomar(reg, r=>r.resp, inbV), "Inbound", "inb", F.dInb)
    + `<div class="card-title" style="margin:14px 0 6px;font-size:13px">Inbound após última coleta dos Top 10 DOPs backlog</div>`
    + (bklTop.length ? `<div class="table-wrap"><table class="data"><thead><tr><th>DOP</th><th>Inbound após última coleta</th><th>Último bip motorista</th><th>Último bip DOP</th><th title="último bip do DOP − último bip do motorista">Diferença (hh:mm)</th><th>Inbound domingo</th></tr></thead><tbody>`
      + bklTop.map(o=>{
          const l = linhaInb.get(o.k) || {};
          const mDop = wbrMin(l.bipDop), mDrv = wbrMin(l.bipDrv);
          const dif = mDop==null ? null : Math.max(0, mDop - (mDrv||0));
          return `<tr><td>${wbrDopTxt(o.r)}</td><td><b>${sdNum(inbPosDop.get(o.k)||0)}</b></td><td>${esc(l.bipDrv||"")}</td><td>${esc(l.bipDop||"")}</td><td style="color:var(--critical)">${dif==null ? "—" : wbrHHMM(dif)}</td><td>${domingos.length ? sdNum(inbDomDop.get(o.k)||0) : "—"}</td></tr>`;
        }).join("") + `</tbody></table></div>` : '<div class="empty-state">Sem DOPs com backlog nesse dia.</div>'));

  // 3) 4) 5) semanais — sempre da semana FECHADA anterior à semana escolhida
  // (ex.: Week 47 → backlog seg 16/11 e inbound sáb 14/11; Mis-Scan, Same Day e
  // FIFO da Week 46, de 09/11 a 14/11). Sem semana anterior na base, usa a própria.
  const semFech = (WBR.semanas.filter(w=> w < sem).pop()) || sem;
  const diasFech = WBR.dias.filter(d=> WBR.rows.some(r=>r.data===d && r.semana===semFech && (r.out || r.mis || r.semFifo)));
  const rotSem = "Week " + semFech + (diasFech.length ? " · " + fmtDiaBR(diasFech[0]) + " a " + fmtDiaBR(diasFech[diasFech.length-1]) : "");
  const semanal = (id, titulo, rotulo, rotTop, fn, ind) => {
    const v = r => r.semana===semFech ? fn(r) : 0;
    const top = wbrSomar(esc_, r=>r.dop, v).slice(0,10);
    const tot = esc_.reduce((t,r)=>t+v(r),0);
    wbrCard(id, titulo, rotSem,
      wbrTabResp(wbrSomar(reg, r=>r.resp, v), rotulo, ind, "W" + semFech)
      + `<div class="card-title" style="margin:14px 0 6px;font-size:13px">${rotTop}</div>`
      + (top.length ? `<div class="table-wrap"><table class="data"><thead><tr><th>DOP</th><th>${rotulo}</th><th>% do total</th><th>% acumulado</th></tr></thead><tbody>`
        + (()=>{ let a = 0; return top.map(o=>{ a += o.v; return `<tr><td>${wbrDopTxt(o.r)}</td><td><b>${sdNum(o.v)}</b></td><td>${wbrPct(o.v,tot)}</td><td>${wbrPct(a,tot)}</td></tr>`; }).join(""); })()
        + `</tbody></table></div>` + wbrRodape(top, tot, rotulo.toLowerCase()) : '<div class="empty-state">Nada nessa semana. 🎉</div>'));
  };
  semanal("wbr-card-mis", "🔍 Mis-Scan", "Mis Scan", "Top 10 Mis Scan", r=>r.mis, "mis");
  semanal("wbr-card-sd", "⏱ Same Day", "Fora do Same Day", "Top 10 fora do Same Day", wbrForaSd, "sd");
  semanal("wbr-card-fifo", "📅 FIFO", "Pacotes fora do FIFO", "Top 10 ofensores FIFO", r=>r.semFifo, "fifo");
  wbrLosses(semFech, diasFech);

  wbrJustLigar();
  document.querySelectorAll("#sec-wbr .wbr-resp").forEach(tr=> tr.onclick = ()=>{ F.resp = F.resp===tr.dataset.resp ? "" : tr.dataset.resp; renderWbr(); });
}
(function(){
  const $ = id => document.getElementById(id);
  $("wbr-f-reg").addEventListener("change", e=>{ WBR_F.reg = e.target.value; WBR_F.resp = ""; renderWbr(); });
  $("wbr-f-resp").addEventListener("change", e=>{ WBR_F.resp = e.target.value; renderWbr(); });
  // trocar a semana leva as datas do backlog e do inbound junto
  $("wbr-f-sem").addEventListener("change", e=>{ WBR_F.sem = e.target.value; wbrDatasDaSemana(WBR_F.sem); renderWbr(); });
  // trocar a data do backlog já sugere o inbound do dia útil anterior
  $("wbr-f-dbkl").addEventListener("change", e=>{ if(!e.target.value) return; WBR_F.dBkl = e.target.value; WBR_F.dInb = wbrInbAnterior(WBR_F.dBkl); renderWbr(); });
  $("wbr-f-dinb").addEventListener("change", e=>{ if(!e.target.value) return; WBR_F.dInb = e.target.value; renderWbr(); });
  $("wbr-limpar").addEventListener("click", ()=>{ WBR_F.resp = ""; WBR_F.reg = WBR && WBR.rows.some(r=>r.reg==="CO") ? "CO" : ""; if(WBR){ WBR_F.sem = String(wbrSemanaPadrao()); wbrDatasPadrao(); } renderWbr(); });
})();
// em segundo plano: primeiro o cache do navegador, depois a base nova
wbrCacheCarregar();
setTimeout(()=>{ if(!WBR_PEND) loadWbr(true); }, 8000);
setInterval(()=>{ if(!WBR_PEND) loadWbr(true); }, 30 * 60 * 1000);
// ==================== NSS FORA DO RAIO (FM) ====================
// ?tipo=nss (Nss.gs) — planilha "NSS Suspeitos | Centro-Oeste | Painel de
// Investigação", aba REVERSAO_D0 (bloco REGISTRO / HISTÓRICO). As colunas
// são achadas pelo nome do cabeçalho. Também alimenta o indicador
// "Tratativas de NSS" das Justificativas.
let NSS_LOADED = false, NSS_PROMESSA = null, NSS_ERRO = "", NSS_META = {};
// Site onde os analistas registram a tratativa (Shopee SPX · Painel de Tratativa de Ocorrências NSS).
// Cole aqui o link completo da barra de endereço desse site. Vazio = "Sem tratativa" não vira link.
const NSS_LINK_TRATATIVA = "https://script.google.com/a/macros/shopee.com/s/AKfycbzGIN1ACuCcpo0QoKbNw0jaSOOKs-xMYXYBmK0v6xVyOS2qlIaOO0QpWzN8jrakrLxT/exec";
const nssLinkOk = () => /^https:\/\//.test(NSS_LINK_TRATATIVA);
let NSS_ROWS = [], NSS_DIAS = [];
const NSS_F = { ini:"", fim:"", sub:"", station:"", just:"", res:"", tipo:"", busca:"" };
const NSS_CAMPOS = {
  dh: /data\s*\/?\s*hora|data e hora/i, tipo: /^tipo$/i, station: /^(hub|station|base|hub_code)$/i,
  driverId: /driver\s*_?id|id\s*(do\s*)?driver/i, driver: /^(driver|motorista|driver_name|nome do driver)$/i,
  transp: /transportadora|agency|3pl/i, seller: /^(seller|loja|shop)/i, just: /justificativa/i,
  espera: /espera/i, task: /^task/i, sub: /^sub/i, resultado: /^resultado/i
};
// Resultado da tratativa do analista (coluna "Resultado" da planilha): vazio = ainda não tratada
const nssStatus = r => r.resultado || "Sem tratativa";
const nssStatusCls = st => /colet/i.test(st) ? "good" : /sem tratativa/i.test(st) ? "critical" : "warning";
// Raio a partir da coluna "Tipo": "Fora do raio" e "Raio + horário" = fora do raio;
// "Fora do horário" sozinho = dentro do raio (só chegou fora do horário)
const nssForaRaio = r => /raio/i.test(r.tipo || "");
function nssRaioTxt(r){
  const t = String(r.tipo || "").trim();
  if(!t) return "—";
  const min = (t.match(/\(([^)]*)\)/) || [])[1];
  const horario = /hor[aá]rio/i.test(t) ? " · fora do horário" + (min ? " (" + min + ")" : "") : "";
  return (nssForaRaio(r) ? "Fora do raio" : "Dentro do raio") + horario;
}
const nssNum = v => { const n = parseInt(String(v == null ? "" : v).replace(/\D/g, ""), 10); return isNaN(n) ? 0 : n; };
function nssMapaSub(){
  const m = {};
  try{ (DATA || []).forEach(d => { if(d.estacao && d.subreg) m[d.estacao] = d.subreg; }); }catch(e){}
  try{ (LD_AGG || []).forEach(r => { if(r.station && r.sub) m[r.station] = r.sub; }); }catch(e){}
  try{ (AL_ROWS || []).forEach(r => { if(r.station && r.sub) m[r.station] = r.sub; }); }catch(e){}
  try{ Object.assign(m, JU.subPorStation); }catch(e){}
  return m;
}
function nssMontar(json){
  const cols = (json.cols || []).map(c => String(c || "").trim());
  const idx = {};
  Object.keys(NSS_CAMPOS).forEach(k => { idx[k] = cols.findIndex(c => NSS_CAMPOS[k].test(c)); });
  // "Driver ID" também casa com /driver/ — garante que o nome não pegue a coluna do ID
  if(idx.driver < 0) idx.driver = cols.findIndex((c, i) => /driver|motorista/i.test(c) && i !== idx.driverId);
  if(idx.resultado < 0) idx.resultado = cols.findIndex(c => /resultado|revertid|tratativa/i.test(c));
  // a 1ª "Justificativa" é a do motorista; a que vem depois do "Resultado" é a do analista
  idx.justAnalista = cols.findIndex((c, i) => /justificativa/i.test(c) && i !== idx.just && (idx.resultado < 0 || i > idx.resultado));
  const pega = (l, k) => idx[k] >= 0 ? String(l[idx[k]] == null ? "" : l[idx[k]]).trim() : "";
  const subDe = nssMapaSub();
  return (json.rows || []).map(l => {
    const dh = pega(l, "dh");
    let m = dh.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s*(\d{1,2}:\d{2})?/), data = "", hora = "";
    if(m){ data = m[3] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[1]).slice(-2); hora = m[4] || ""; }
    else if((m = dh.match(/^(\d{4}-\d{2}-\d{2})[ T]?(\d{2}:\d{2})?/))){ data = m[1]; hora = m[2] || ""; }
    const station = pega(l, "station");
    return { data, hora, tipo: pega(l, "tipo"), station, sub: pega(l, "sub") || subDe[station] || "",
      driverId: pega(l, "driverId"), driver: pega(l, "driver"), transp: pega(l, "transp"), seller: pega(l, "seller"),
      just: pega(l, "just") || "—", espera: nssNum(pega(l, "espera")), task: pega(l, "task"), resultado: pega(l, "resultado"), justAnalista: pega(l, "justAnalista") };
  }).filter(r => r.data);
}
function loadNss(silencioso){
  const box = document.getElementById("nss-loading");
  if(!silencioso && !NSS_LOADED){ box.innerHTML = loaderHtml("Carregando os casos de NSS…"); document.getElementById("nss-conteudo").style.display = "none"; }
  if(NSS_PROMESSA) return NSS_PROMESSA;
  NSS_PROMESSA = (async () => {
    try{
      const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
      const json = await fetchViaIframe(API_URL + sep + "tipo=nss", 90000);
      if(!json || !Array.isArray(json.cols) || !Array.isArray(json.rows)) throw new Error("resposta sem dados — confira se o Nss.gs e a rota nss do webapp.gs foram publicados (nova versão da implantação)");
      if(json.erro) throw new Error(json.erro);
      NSS_ROWS = nssMontar(json);
      if(json.rows.length && !NSS_ROWS.length) throw new Error("a planilha devolveu " + json.rows.length + " linhas, mas não reconheci as datas (ex.: \"" + String(json.rows[0][0] || "") + "\"). Colunas lidas: " + json.cols.join(", "));
      NSS_META = { em: json.atualizadoEm || "", diag: json.diag || "", total: json.rows.length, cols: json.cols };
      const ultAntes = NSS_DIAS[NSS_DIAS.length - 1];
      NSS_DIAS = [...new Set(NSS_ROWS.map(r => r.data))].sort();
      if(!NSS_F.ini || (NSS_F.ini === ultAntes && NSS_F.fim === ultAntes)) nssPreset("hoje");
      NSS_LOADED = true; NSS_ERRO = "";
      box.innerHTML = ""; document.getElementById("nss-conteudo").style.display = "";
      nssBadge();
      if(document.getElementById("sec-nss").classList.contains("active")) renderNss();
    } catch(err){
      console.error("NSS:", err);
      NSS_ERRO = err.message;
      if(!NSS_LOADED && document.getElementById("sec-nss").classList.contains("active")){
        box.innerHTML = '<div class="empty-state">⚠ Não foi possível carregar os casos de NSS (' + esc(err.message) + '). <a href="#" id="nss-retry">Tentar de novo</a></div>';
        const a = document.getElementById("nss-retry"); if(a) a.onclick = ev => { ev.preventDefault(); loadNss(); };
      }
    } finally { NSS_PROMESSA = null; }
  })();
  return NSS_PROMESSA;
}
function nssHoje(){ const d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
function nssPreset(p){
  const hoje = nssHoje(), ult = NSS_DIAS[NSS_DIAS.length - 1] || hoje;
  const ontem = (() => { const d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); })();
  if(p === "hoje"){ NSS_F.ini = NSS_F.fim = hoje; }
  else if(p === "ontem"){ NSS_F.ini = NSS_F.fim = ontem; }
  else if(p === "7d"){ const d = new Date(); d.setDate(d.getDate() - 6); NSS_F.ini = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); NSS_F.fim = hoje > ult ? hoje : ult; }
  else { NSS_F.ini = NSS_DIAS[0] || hoje; NSS_F.fim = hoje > ult ? hoje : ult; }
}
function nssPresetAtual(){
  for(const p of ["hoje", "ontem", "7d", "tudo"]){
    const s = { ini: NSS_F.ini, fim: NSS_F.fim }; nssPreset(p);
    const igual = NSS_F.ini === s.ini && NSS_F.fim === s.fim; NSS_F.ini = s.ini; NSS_F.fim = s.fim;
    if(igual) return p;
  }
  return "";
}
function nssBadge(){
  const el = document.getElementById("nav-nss-badge"); if(!el) return;
  // número no menu = NSS de hoje ainda sem tratativa do analista
  const h = nssHoje(), q = NSS_ROWS.filter(r => r.data === h && !r.resultado).length;
  el.textContent = q; el.style.display = q ? "" : "none";
  el.title = q + (q === 1 ? " NSS de hoje sem tratativa" : " NSS de hoje sem tratativa");
}
function nssFiltrar(ignorar){
  const b = (NSS_F.busca || "").toLowerCase();
  return NSS_ROWS.filter(r => (!NSS_F.ini || r.data >= NSS_F.ini) && (!NSS_F.fim || r.data <= NSS_F.fim)
    && (ignorar === "sub" || !NSS_F.sub || r.sub === NSS_F.sub)
    && (ignorar === "station" || !NSS_F.station || r.station === NSS_F.station)
    && (ignorar === "just" || !NSS_F.just || r.just === NSS_F.just)
    && (ignorar === "res" || !NSS_F.res || nssStatus(r) === NSS_F.res)
    && (ignorar === "tipo" || !NSS_F.tipo || (r.tipo || "—") === NSS_F.tipo)
    && (!b || [r.driver, r.driverId, r.seller, r.station, r.transp, r.task].join(" ").toLowerCase().includes(b)));
}
function nssGrupos(lista, k){
  const m = {}; lista.forEach(r => { const key = r[k] || "—"; const g = m[key] || (m[key] = { label:key, casos:0, espera:0 }); g.casos++; g.espera += r.espera; });
  return Object.values(m).sort((a,b) => b.casos - a.casos || b.espera - a.espera);
}
function nssBarras(id, gs, ativo, click){
  const el = document.getElementById(id), max = Math.max(1, ...gs.map(g => g.casos));
  el.innerHTML = gs.map((g,i) => `<div class="sd-bar-row${ativo === g.label ? " active" : ""}" data-i="${i}" style="cursor:pointer" title="${esc(g.label)}: ${g.casos} casos · ${g.espera.toLocaleString("pt-BR")} pedidos em espera">
      <div class="sd-bar-label">${esc(g.label)}</div>
      <div class="sd-bar-track"><div class="sd-bar-fill" style="width:${(g.casos / max * 100).toFixed(1)}%"></div></div>
      <div class="sd-bar-val">${g.casos.toLocaleString("pt-BR")}</div></div>`).join("") || '<div class="sd-hint">Nenhum caso no período.</div>';
  el.querySelectorAll(".sd-bar-row").forEach(row => row.addEventListener("click", () => click(gs[+row.dataset.i].label)));
}
function renderNss(){
  if(!NSS_LOADED) return;
  const n = v => (v || 0).toLocaleString("pt-BR"), pct = (a,b) => b ? (a / b * 100).toFixed(1).replace(".", ",") + "%" : "—";
  const opcoes = (id, vals, atual, vazio) => { document.getElementById(id).innerHTML = `<option value="">${vazio}</option>` + vals.map(v => `<option value="${esc(v)}"${v === atual ? " selected" : ""}>${esc(v)}</option>`).join(""); };
  opcoes("nss-f-sub", [...new Set(NSS_ROWS.map(r => r.sub).filter(Boolean))].sort(), NSS_F.sub, "Todas");
  opcoes("nss-f-station", [...new Set(nssFiltrar("station").map(r => r.station).filter(Boolean))].sort(), NSS_F.station, "Todas");
  opcoes("nss-f-just", [...new Set(NSS_ROWS.map(r => r.just).filter(Boolean))].sort(), NSS_F.just, "Todas");
  opcoes("nss-f-res", [...new Set(NSS_ROWS.map(nssStatus))].sort(), NSS_F.res, "Todos");
  opcoes("nss-f-tipo", [...new Set(NSS_ROWS.map(r => r.tipo || "—"))].sort(), NSS_F.tipo, "Todos");
  document.getElementById("nss-f-ini").value = NSS_F.ini; document.getElementById("nss-f-fim").value = NSS_F.fim;
  const pa = nssPresetAtual();
  document.querySelectorAll("#nss-periodo button").forEach(b => b.classList.toggle("active", b.dataset.p === pa));
  document.getElementById("nss-subtitle").textContent = "— " + (NSS_F.ini === NSS_F.fim ? histRotuloDia(NSS_F.ini) : fmtDiaBR(NSS_F.ini) + " a " + fmtDiaBR(NSS_F.fim))
    + (NSS_META.em ? " · planilha lida às " + NSS_META.em.slice(11) : "")
    + " · " + NSS_ROWS.length + " casos na base";
  // base vazia: mostra o que o Apps Script achou na planilha (ajuda a achar o problema)
  const diagEl = document.getElementById("nss-diag");
  if(diagEl){
    diagEl.style.display = NSS_ROWS.length ? "none" : "";
    diagEl.innerHTML = NSS_ROWS.length ? "" : "⚠ A planilha de NSS foi lida, mas nenhum caso veio. " + esc(NSS_META.diag || "Publique o Nss.gs novo (nova versão da implantação).")
      + (NSS_META.cols && NSS_META.cols.length ? "<br><small>Colunas lidas: " + esc(NSS_META.cols.join(" · ")) + "</small>" : "");
  }
  const l = nssFiltrar();
  const sts = new Set(l.map(r => r.station)), sellers = new Set(l.map(r => r.seller));
  const porDriver = nssGrupos(l, "driverId"), reinc = porDriver.filter(g => g.casos > 1).length;
  const esp = l.reduce((t,r) => t + r.espera, 0);
  const semPac = l.filter(r => /pacote/i.test(r.just)).length, fech = l.filter(r => /fechad/i.test(r.just)).length;
  renderKpis("nss-kpis", [
    { label:"Casos de NSS", value:n(l.length), icon:"📍", cls: l.length ? "crit" : "", sub: "em " + sts.size + (sts.size === 1 ? " station" : " stations") },
    { label:"Drivers envolvidos", value:n(porDriver.length), icon:"🧑‍✈️", cls: reinc ? "warn" : "", sub: reinc ? reinc + " com mais de 1 caso" : "nenhum reincidente" },
    (() => { const tr = l.filter(r => r.resultado).length, pend = l.length - tr, col = l.filter(r => /colet/i.test(r.resultado)).length;
      return { label:"Tratadas pelo analista", value: l.length ? n(tr) + " de " + n(l.length) : "0", icon:"🧑‍💼", cls: pend ? "crit" : "",
        sub: l.length ? (pend ? n(pend) + " sem tratativa" : "todas tratadas") + " · " + n(col) + " coletadas" : "nenhum caso" }; })(),
    { label:"Sellers afetados", value:n(sellers.size), icon:"🏪" },
    { label:"Pedidos em espera", value:n(esp), icon:"📦", cls: esp ? "warn" : "", sub:"pedidos que ficaram sem coleta" },
    { label:"\"Não havia pacotes\"", value:pct(semPac, l.length), icon:"🚫", sub:n(semPac) + " casos" },
    { label:"\"Local fechado\"", value:pct(fech, l.length), icon:"🔒", sub:n(fech) + " casos" }
  ]);
  nssBarras("nss-chart-station", nssGrupos(nssFiltrar("station"), "station"), NSS_F.station, lab => { NSS_F.station = NSS_F.station === lab ? "" : lab; renderNss(); });
  nssBarras("nss-chart-just", nssGrupos(nssFiltrar("just"), "just"), NSS_F.just, lab => { NSS_F.just = NSS_F.just === lab ? "" : lab; renderNss(); });
  // drivers com mais casos
  const dr = {};
  l.forEach(r => { const k = r.driverId || r.driver; const g = dr[k] || (dr[k] = { id:r.driverId, nome:r.driver, st:r.station, tr:r.transp, casos:0, esp:0, sellers:new Set(), dias:new Set() }); g.casos++; g.esp += r.espera; g.sellers.add(r.seller); g.dias.add(r.data); });
  const drl = Object.values(dr).sort((a,b) => b.casos - a.casos || b.esp - a.esp).slice(0, 15);
  document.getElementById("nss-tab-driver").innerHTML = "<thead><tr><th>Driver</th><th>Station</th><th>Transportadora</th><th>Casos</th><th>Dias</th><th>Sellers</th><th>Pedidos em espera</th></tr></thead><tbody>"
    + (drl.map(g => `<tr><td><b>${esc(g.nome || "—")}</b> <span class="sd-hint">${esc(g.id)}</span></td><td>${esc(g.st)}</td><td>${esc(typeof coTransp === "function" ? coTransp(g.tr) : g.tr)}</td><td>${g.casos > 1 ? `<span class="badge critical">${g.casos}</span>` : g.casos}</td><td>${g.dias.size}</td><td>${g.sellers.size}</td><td>${n(g.esp)}</td></tr>`).join("")
    || '<tr><td colspan="7" class="sd-hint">Nenhum caso no período.</td></tr>') + "</tbody>";
  // detalhe
  const det = l.slice().sort((a,b) => (b.data + b.hora).localeCompare(a.data + a.hora));
  document.getElementById("nss-total").innerHTML = "<b>" + n(det.length) + "</b> casos";
  const lim = NSS_EXP ? det : det.slice(0, 100);
  const temJa = det.some(r => r.justAnalista);
  document.getElementById("nss-tab-det").innerHTML = "<thead><tr><th>Data/hora</th><th>Tipo</th><th>Station</th><th>Driver</th><th>Transportadora</th><th>Seller</th><th>Justificativa do motorista</th><th>Pedidos em espera</th><th>Resultado</th>" + (temJa ? "<th>Justificativa do analista</th>" : "") + "</tr></thead><tbody>"
    + (lim.map(r => `<tr><td>${fmtDiaBR(r.data)} ${esc(r.hora)}</td><td>${esc(r.tipo || "—")}</td><td>${esc(r.station)}</td><td><b>${esc(r.driver || "—")}</b> <span class="sd-hint">${esc(r.driverId)}</span></td><td>${esc(typeof coTransp === "function" ? coTransp(r.transp) : r.transp)}</td><td>${esc(r.seller)}</td><td>${esc(r.just)}</td><td>${r.espera >= 30 ? `<b style="color:var(--critical)">${n(r.espera)}</b>` : n(r.espera)}</td><td>${!r.resultado && nssLinkOk() ? `<a href="${esc(NSS_LINK_TRATATIVA)}" target="_blank" rel="noopener" class="badge critical nss-link" data-i="${lim.indexOf(r)}" data-task="${esc(r.task || r.driverId || "")}" style="text-decoration:none">Sem tratativa ↗</a>` : `<span class="badge ${nssStatusCls(nssStatus(r))}">${esc(nssStatus(r))}</span>`}</td>${temJa ? `<td style="max-width:280px;white-space:normal">${esc(r.justAnalista || "—")}</td>` : ""}</tr>`).join("")
    || '<tr><td colspan="10" class="sd-hint">Nenhum caso no período.</td></tr>') + "</tbody>";
  NSS_DET_VIS = lim;
  const more = document.getElementById("nss-det-more");
  more.style.display = det.length > 100 ? "" : "none";
  more.textContent = NSS_EXP ? "− Mostrar só os 100 mais recentes" : "+ Ver todos os " + det.length + " casos";
}
let NSS_EXP = false, NSS_DET_VIS = [];
// Popup ao passar o mouse no "Sem tratativa ↗": resumo do caso + o que o clique faz
function nssPopup(){
  let el = document.getElementById("nss-popup");
  if(el) return el;
  el = document.createElement("div");
  el.id = "nss-popup";
  el.style.cssText = "position:fixed;z-index:9999;display:none;max-width:320px;padding:12px 14px;border-radius:10px;"
    + "background:var(--surface-2);color:var(--text-primary);border:1px solid var(--border);border-top:3px solid var(--brand);"
    + "box-shadow:0 8px 24px rgba(0,0,0,.18);font-size:12px;line-height:1.5;pointer-events:none";
  document.body.appendChild(el);
  return el;
}
function nssPopupMostrar(a, ev){
  const r = NSS_DET_VIS[+a.dataset.i]; if(!r) return;
  const el = nssPopup();
  const lin = (l, v) => v ? `<div><span style="color:var(--text-muted)">${l}:</span> ${esc(v)}</div>` : "";
  el.innerHTML = `<div style="font-weight:700;font-size:13px;margin-bottom:6px;color:var(--critical)">NSS sem tratativa do analista</div>`
    + lin("Data/hora", fmtDiaBR(r.data) + " " + r.hora) + lin("Station", r.station) + lin("Driver", (r.driver || "—") + (r.driverId ? " (" + r.driverId + ")" : ""))
    + lin("Seller", r.seller) + lin("Justificativa do motorista", r.just) + lin("Pedidos em espera", r.espera ? r.espera.toLocaleString("pt-BR") : "0")
    + (r.task ? lin("Task", r.task) : "")
    + `<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--grid);color:var(--brand);font-weight:600">${a.dataset.copiado ? "✓ Código copiado — cole na busca do site (Ctrl+V)" : "👆 Clique para abrir o site de tratativa" + (a.dataset.task ? " (o código " + esc(a.dataset.task) + " será copiado)" : "")}</div>`;
  el.style.display = "block";
  nssPopupMover(ev);
}
function nssPopupMover(ev){
  const el = document.getElementById("nss-popup"); if(!el || el.style.display === "none") return;
  const w = el.offsetWidth, h = el.offsetHeight;
  let x = ev.clientX + 14, y = ev.clientY + 14;
  if(x + w > window.innerWidth - 8) x = ev.clientX - w - 14;
  if(y + h > window.innerHeight - 8) y = ev.clientY - h - 14;
  el.style.left = Math.max(8, x) + "px"; el.style.top = Math.max(8, y) + "px";
}
function nssPopupEsconder(){ const el = document.getElementById("nss-popup"); if(el) el.style.display = "none"; }
(function(){
  const $ = id => document.getElementById(id);
  const r = () => renderNss();
  $("nss-f-ini").addEventListener("change", e => { NSS_F.ini = e.target.value; if(NSS_F.fim && NSS_F.fim < NSS_F.ini) NSS_F.fim = NSS_F.ini; r(); });
  $("nss-f-fim").addEventListener("change", e => { NSS_F.fim = e.target.value; if(NSS_F.ini && NSS_F.fim < NSS_F.ini) NSS_F.ini = NSS_F.fim; r(); });
  $("nss-f-sub").addEventListener("change", e => { NSS_F.sub = e.target.value; NSS_F.station = ""; r(); });
  $("nss-f-station").addEventListener("change", e => { NSS_F.station = e.target.value; r(); });
  $("nss-f-just").addEventListener("change", e => { NSS_F.just = e.target.value; r(); });
  $("nss-f-res").addEventListener("change", e => { NSS_F.res = e.target.value; r(); });
  $("nss-f-tipo").addEventListener("change", e => { NSS_F.tipo = e.target.value; r(); });
  document.querySelectorAll("#nss-periodo button").forEach(b => b.addEventListener("click", () => { nssPreset(b.dataset.p); r(); }));
  $("nss-limpar").addEventListener("click", () => { NSS_F.sub = NSS_F.station = NSS_F.just = NSS_F.res = NSS_F.tipo = NSS_F.busca = ""; $("nss-busca").value = ""; nssPreset("hoje"); r(); });
  $("nss-det-more").addEventListener("click", () => { NSS_EXP = !NSS_EXP; r(); });
  // ao abrir o site de tratativa, copia a task (ou o ID do driver) pra colar na busca de lá
  $("nss-tab-det").addEventListener("click", e => { const a = e.target.closest(".nss-link"); if(a && a.dataset.task){ try{ navigator.clipboard.writeText(a.dataset.task); a.dataset.copiado = "1"; nssPopupMostrar(a, e); }catch(err){} } });
  $("nss-tab-det").addEventListener("mouseover", e => { const a = e.target.closest(".nss-link"); if(a) nssPopupMostrar(a, e); });
  $("nss-tab-det").addEventListener("mousemove", e => { if(e.target.closest(".nss-link")) nssPopupMover(e); });
  $("nss-tab-det").addEventListener("mouseout", e => { const a = e.target.closest(".nss-link"); if(a && !a.contains(e.relatedTarget)) nssPopupEsconder(); });
  window.addEventListener("scroll", nssPopupEsconder, true);
  let t; $("nss-busca").addEventListener("input", e => { clearTimeout(t); t = setTimeout(() => { NSS_F.busca = e.target.value; r(); }, 200); });
})();
// em segundo plano: carrega ao abrir o painel e relê a cada 15 min (a planilha atualiza durante o dia)
setTimeout(() => { if(!NSS_LOADED) loadNss(true); }, 5000);
setInterval(() => { if(!NSS_PROMESSA) loadNss(true).then(() => { if(typeof juRender === "function") juRender(); }).catch(() => {}); }, 15 * 60 * 1000);
// ==================== JUSTIFICATIVAS (grupo Dados) ====================
// Justificativas diárias da sub-regional CO, por station (da maior para a
// menor em volume), para No Show 3PL, Partial Pickup, OTP, Lead Time e Same Day,
// + indicadores extras ("+ Adicionar indicador").
// Protegida por senha de 4 dígitos. A senha é conferida no Apps Script
// (Justificativas.gs, propriedade do script JUST_PIN) — não fica no site.
// Salvo na aba JUSTIFICATIVAS_CO (rotas ?tipo=justlistar e ?tipo=justsalvar).
const JU_SUB = "CO";          // sub-regional desta aba
const JU_META_SD = 0.80;      // Same Day: target é ACIMA de 80% — 80% ou menos pede justificativa
const JU_META_SD_SUB = 0.90;  // meta do Same Day da sub-regional inteira (todas as stations juntas)
// Target de Same Day específico por station (sobrepõe o JU_META_SD só nelas)
const JU_META_SD_STATION = { "SOC-GO2": 0.90 };
const juMetaSd = nome => { const k = String(nome || "").toUpperCase().trim(); return JU_META_SD_STATION[k] != null ? JU_META_SD_STATION[k] : JU_META_SD; };
const JU_FORA_STATION = /^XPT|^n[aã]o informad[oa]$|^-+$|^—$/i; // não entram como station nas justificativas (XPT e station "Não informado")
// As bases chamam a sub de jeitos diferentes ("CO" na BASE_TRATADA, "CO/N" no Same Day…)
const JU_SEM_ROTA = "o Web App não reconheceu a rota justlistar — confira no webapp.gs as rotas justlistar/justsalvar e publique uma NOVA VERSÃO da implantação";
const juEhSub = v => { const t = String(v || "").toUpperCase().replace(/\s+/g, ""); return t === JU_SUB || t.startsWith(JU_SUB + "/"); };
const JU_META_LT = 9;         // Lead Time: meta de 9h para todas as stations. Conta a hora cheia: 9,00 a 9,99h está DENTRO da meta; só 10h ou mais pede justificativa
const JU_N_OFENSORES = 5;
const JU_DIAS_ABAS = 7;
const JU_LIM_LINHAS = 15;
const JU_INDS = [
  { id:"ns",  nome:"No Show 3PL" },
  { id:"pp",  nome:"Partial Pickup" },
  { id:"al",  nome:"Rotas não alocadas" },
  { id:"nss", nome:"Tratativas de NSS" },
  { id:"otp", nome:"Falha de OTP" },
  { id:"sd",  nome:"Same Day" }
];
const JU = {
  pin: "", liberado: false, dia: "", diasDisp: [], filtro: "todas",
  sd: {}, lt: {}, just: {}, justErro: "",
  editando: {}, rascunho: {}, abertos: {}, novos: {}, alin: {},
  subPorStation: {}, nomePorDop: {}, analistas: new Set(), ultimo: null, iniciado: false
};
try{ JU.pin = sessionStorage.getItem("ju_pin") || ""; JU.station = sessionStorage.getItem("ju_station") || ""; }catch(e){}
const juPct = v => (v * 100).toFixed(2).replace(".", ",") + "%";
const juHoras = v => v.toFixed(2).replace(".", ",") + "h";
const juNum = n => (n || 0).toLocaleString("pt-BR");
const juDow = iso => new Date(iso + "T12:00:00Z").getUTCDay();
const JU_SEMANA = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
const juKey = v => String(v == null ? "" : v).replace(/\D/g, "");
const juDop = v => { const s = String(v == null ? "" : v).trim(); return /^dop/i.test(s) ? s.toUpperCase() : (/^\d{1,5}$/.test(s) ? "DOP" + s : s); };
const juChave = (dia, station, ind) => [dia, JU_SUB, station, ind].join("|");
function juApi(params, timeout){
  const sep = API_URL.indexOf("?") >= 0 ? "&" : "?";
  const q = Object.keys(params).map(k => k + "=" + encodeURIComponent(params[k])).join("&");
  return fetchViaIframe(API_URL + sep + q, timeout || 60000).then(json => {
    if(json && json.pinErrado){ const e = new Error(json.erro || "senha incorreta"); e.pin = true; throw e; }
    if(json && json.erro) throw new Error(json.erro);
    return json;
  });
}
// Quando o Apps Script está ocupado (outra execução segurando a trava —
// ex.: gatilho de atualização das bases), o salvamento volta com erro de
// "lock". Nesse caso tenta de novo sozinho, esperando um pouco mais a cada vez.
const JU_ERRO_OCUPADO = /lock|trava|ocupado|busy|too many|simultane/i;
async function juApiComRetentativa(params, aoRetentar, tentativas){
  const max = tentativas || 4, esperas = [3000, 6000, 10000];
  for(let n = 1; ; n++){
    try{
      return await juApi(params);
    } catch(err){
      if(err.pin || n >= max || !JU_ERRO_OCUPADO.test(err.message || "")){
        if(JU_ERRO_OCUPADO.test(err.message || "")) err.message = "o servidor está ocupado atualizando as bases. Espere 1 minuto e clique em salvar de novo (o texto não se perdeu).";
        throw err;
      }
      if(aoRetentar) aoRetentar(n + 1);
      await new Promise(r => setTimeout(r, esperas[Math.min(n - 1, esperas.length - 1)]));
    }
  }
}
const juLinhas = json => (json.rows || []).map(r => { const o = {}; json.cols.forEach((c,i) => o[c] = r[i]); return o; });

// ---- senha ----
function juMostrarGate(msg){
  JU.liberado = false;
  document.getElementById("ju-gate").style.display = "";
  document.getElementById("ju-app").style.display = "none";
  document.getElementById("ju-pin-erro").textContent = msg || "";
  document.getElementById("ju-subtitle").textContent = "";
  const inp = document.getElementById("ju-pin"); inp.value = ""; setTimeout(()=> inp.focus(), 50);
}
async function juEntrar(pin){
  const btn = document.getElementById("ju-pin-btn"), erro = document.getElementById("ju-pin-erro");
  if(!/^\d{4}$/.test(pin)){ erro.textContent = "A senha tem 4 números."; return; }
  btn.disabled = true; btn.textContent = "Conferindo…"; erro.textContent = "";
  try{
    const json = await juApi({ tipo:"justlistar", sub:JU_SUB, pin });
    if(!json || !Array.isArray(json.itens)) throw new Error(JU_SEM_ROTA);
    JU.pin = pin; try{ sessionStorage.setItem("ju_pin", pin); }catch(e){}
    juGuardarJust(json);
    JU.liberado = true;
    document.getElementById("ju-gate").style.display = "none";
    document.getElementById("ju-app").style.display = "";
    juIniciar();
  } catch(err){
    if(err.pin){ JU.pin = ""; try{ sessionStorage.removeItem("ju_pin"); }catch(e){} erro.textContent = err.message === "senha incorreta" ? "Senha incorreta." : err.message; }
    else erro.textContent = "Não consegui conferir agora (" + err.message + ").";
    const inp = document.getElementById("ju-pin"); inp.value = ""; inp.focus();
  } finally { btn.disabled = false; btn.textContent = "Entrar"; }
}
function juAbrirAba(){
  if(JU.liberado){ juRender(); return; }
  if(JU.pin){ juEntrar(JU.pin); juMostrarGate(""); document.getElementById("ju-pin-erro").textContent = "Conferindo a senha…"; return; }
  juMostrarGate("");
}

// ---- carga ----
async function juIniciar(){
  if(JU.iniciado){ juRender(); return; }
  JU.iniciado = true;
  document.getElementById("ju-estacoes").innerHTML = loaderHtml("Carregando o Same Day…");
  try{
    const sd = await fetchViaIframe(API_URL + (API_URL.indexOf("?") >= 0 ? "&" : "?") + "tipo=sameday", 90000);
    JU.diasDisp = (sd.diasDisponiveis || []).slice().sort();
    const ult = sd.ultimoDia || sd.refDia || JU.diasDisp[JU.diasDisp.length - 1];
    if((sd.periodoIni || sd.refDia) === ult && (sd.periodoFim || sd.refDia) === ult) juGuardarSd(ult, sd);
    // bases grandes: as mesmas das abas OTP e Desempenho por Loja (com cache do navegador)
    if(!OTP && !OTP_PEND) loadOtp(true);
    if(OTP_PEND) OTP_PEND.then(()=> juRender()).catch(()=> juRender());
    if(!LD_LOADED){ const p = loadLoja(true); if(p) p.then(()=> juRender()).catch(()=> juRender()); }
    // rotas não alocadas: mesma base da aba Alocações & Rotas extras
    if(!AL_LOADED){ const p = loadAlocacoes(true); if(p) p.then(()=> juRender()).catch(()=> juRender()); }
    // Tratativas de NSS: mesma base da aba Tratativas de NSS
    if(!NSS_LOADED){ const p = loadNss(true); if(p) p.then(()=> juRender()).catch(()=> juRender()); }
    await juAbrirDia(ult);
  } catch(err){
    JU.iniciado = false;
    document.getElementById("ju-estacoes").innerHTML = `<div class="empty-state">⚠ Não foi possível carregar (${esc(err.message)}). <a href="#" id="ju-retry">Tentar de novo</a></div>`;
    const a = document.getElementById("ju-retry"); if(a) a.onclick = ev => { ev.preventDefault(); juIniciar(); };
  }
}
function juGuardarSd(dia, json){
  const rs = juLinhas(json);
  rs.forEach(r => {
    if(r.station && r.subreg) JU.subPorStation[r.station] = r.subreg;
    if(r.id && r.nome) JU.nomePorDop[juKey(r.id)] = r.nome;
    if(juEhSub(r.subreg) && r.resp) JU.analistas.add(String(r.resp).trim());
  });
  JU.sd[dia] = rs.filter(r => juEhSub(r.subreg));
  JU.sd[dia].bips = juAcharBips(json);
  juAtualizarAnalistas();
}
// Colunas de "último bip" que o SameDay.gs manda (as mesmas da aba Same Day):
// a do motorista é a hora da coleta; a do DOP é a última bipagem da agência.
// Reconhece pelo cabeçalho da planilha; se não reconhecer, as colunas não aparecem.
function juAcharBips(json){
  const bips = Array.isArray(json && json.bips) ? json.bips.filter(b => b && b.k && (json.cols || []).indexOf(b.k) >= 0) : [];
  const nome = b => String(b.nome || b.k);
  const drv = bips.find(b => /motorista|driver|coleta|fm\b|first.?mile/i.test(nome(b)));
  const dop = bips.find(b => b !== drv && /dop|ag[eê]ncia|pudo|loja|seller|inbound/i.test(nome(b)));
  return { drv: drv ? drv.k : "", dop: dop ? dop.k : "" };
}
// Hora "hh:mm" (aceita "2026-12-02 14:35:10", "14:35" etc.) → minutos do dia
const juMin = v => { const m = /(\d{1,2}):(\d{2})/.exec(String(v || "")); return m ? (+m[1]) * 60 + (+m[2]) : null; };
const juHHMM = m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
const juHoraTxt = v => { const m = juMin(v); return m == null ? "—" : juHHMM(m); };
// Diagnóstico automático do DOP fora do Same Day
function juDiagSd(r, bips){
  const mDrv = bips.drv ? juMin(r[bips.drv]) : null, mDop = bips.dop ? juMin(r[bips.dop]) : null;
  const posCol = +r.posColD || 0;
  if(mDrv == null) return posCol > 0 ? "Entrada após a coleta" : "Sem bip do motorista no dia";
  if(mDop != null && mDop > mDrv) return "Entrada após a coleta (+" + juHHMM(mDop - mDrv) + ")";
  return "Pronto antes da coleta e não coletado";
}
async function juCarregarSd(dia){
  if(JU.sd[dia]) return;
  const json = SD_CACHE_DATAS[dia + "_" + dia] || await juApi({ tipo:"sameday", ini:dia, fim:dia }, 90000);
  juGuardarSd(dia, json);
}
async function juCarregarLt(dia){
  if(JU.lt[dia]) return;
  try{
    const json = LT_CACHE[dia + "_" + dia] || await juApi({ tipo:"leadtime", ini:dia, fim:dia }, 90000);
    const rs = juLinhas(json).filter(r => juEhSub(r.subreg || JU.subPorStation[r.station]));
    if(json.periodoIni && json.periodoIni !== dia) rs.aviso = "o Lead Time desse dia ainda não está na base";
    JU.lt[dia] = rs;
  } catch(err){ const rs = []; rs.erro = err.message; JU.lt[dia] = rs; }
}
function juGuardarJust(json){
  JU.just = {};
  (json && json.itens || []).forEach(o => { JU.just[o.chave] = o; if(o.resp) JU.analistas.add(o.resp); });
  JU.justErro = "";
  juAtualizarAnalistas();
}
async function juCarregarJust(){
  try{
    const json = await juApi({ tipo:"justlistar", sub:JU_SUB, pin:JU.pin });
    if(!json || !Array.isArray(json.itens)) throw new Error(JU_SEM_ROTA);
    juGuardarJust(json);
  }
  catch(err){ if(err.pin){ juMostrarGate("A senha mudou. Digite a nova senha."); return; } JU.justErro = err.message; }
  juRender();
}
async function juAbrirDia(dia){
  JU.dia = dia; JU.abertos = {};
  juRenderDias();
  document.getElementById("ju-estacoes").innerHTML = loaderHtml("Carregando " + fmtDiaBR(dia) + "…");
  document.getElementById("ju-kpis").innerHTML = ""; document.getElementById("ju-sdsub").innerHTML = "";
  try{
    await juCarregarSd(dia);   // Lead Time saiu das Justificativas (dez/2026)
    if(JU.dia !== dia) return;
    juRender();
  } catch(err){
    if(JU.dia !== dia) return;
    document.getElementById("ju-estacoes").innerHTML = `<div class="empty-state">⚠ Não consegui carregar ${fmtDiaBR(dia)} (${esc(err.message)}).</div>`;
  }
}

// ---- montagem do dia ----
function juSubDe(r){ return r.sub || r.subreg || JU.subPorStation[r.station] || r.regPudo || ""; }
function juMontarDia(dia){
  const sd = JU.sd[dia] || [], lt = JU.lt[dia] || [];
  const otpOk = OTP && OTP.rows, ldOk = LD_LOADED;
  const st = {};
  const pega = nome => st[nome] || (st[nome] = { nome, out:0, sd:0, linhasSd:[], ltRows:[], otp:[], ns:[], pp:[], al:[], nss:[] });
  sd.forEach(r => { const o = pega(r.station || "—"); o.out += +r.outD || 0; o.sd += +r.sdD || 0; o.linhasSd.push(r); });
  lt.forEach(r => pega(r.station || "—").ltRows.push(r));
  if(otpOk) OTP.rows.forEach(r => { if(r.data === dia && r.falha && juEhSub(juSubDe(r))) pega(r.station || "—").otp.push(r); });
  if(ldOk) LD_DET.forEach(r => {
    if(r.data !== dia || !juEhSub(juSubDe(r))) return;
    if(r.perf === "No Show 3PL") pega(r.station || "—").ns.push(r);
    else if(r.perf === "Partial Pickup") pega(r.station || "—").pp.push(r);
  });
  if(AL_LOADED) AL_ROWS.forEach(r => { if(r.data === dia && !r.alocada && juEhSub(r.sub || JU.subPorStation[r.station])) pega(r.station || "—").al.push(r); });
  if(NSS_LOADED){ const daSub = new Set(juStationsDaSub()); NSS_ROWS.forEach(r => { if(r.data === dia && (juEhSub(r.sub) || daSub.has(r.station))) pega(r.station || "—").nss.push(r); }); }
  // todas as stations da sub aparecem, mesmo sem movimento no dia (vão para o fim)
  juStationsDaSub().forEach(nome => pega(nome));
  delete st["—"];
  Object.keys(st).forEach(k => { if(JU_FORA_STATION.test(k)) delete st[k]; });
  const lista = Object.values(st).sort((a,b) => b.out - a.out || a.nome.localeCompare(b.nome));
  lista.forEach(s => {
    s.inds = JU_INDS.map(def => juMontarInd(def, s, dia, otpOk, ldOk));
    const pre = juChave(dia, s.nome, "x:");
    Object.keys(JU.just).filter(k => k.startsWith(pre)).sort().forEach(k => {
      const nome = k.slice(pre.length);
      s.inds.push({ id:"x:" + nome, nome, chave:k, extra:true, ok:false, valor:JU.just[k].valor || "", cab:[], itens:[], nota:"" });
    });
  });
  return lista;
}
// Stations da sub-regional, juntando todas as bases que o painel já tem
// (BASE_TRATADA, Same Day, Lead Time, OTP, Desempenho por Loja, Coletas, Backlog).
// Guarda a lista no navegador para nenhuma sumir num dia sem dados.
function juStationsDaSub(){
  const set = new Set();
  const add = (st, sub) => { st = String(st || "").trim(); if(st && st !== "—" && juEhSub(sub) && !JU_FORA_STATION.test(st)) set.add(st); };
  try{ (DATA || []).forEach(d => add(d.estacao, d.subreg)); }catch(e){}
  Object.keys(JU.subPorStation).forEach(st => add(st, JU.subPorStation[st]));
  Object.values(JU.lt).forEach(rs => (rs || []).forEach(r => add(r.station, r.subreg || JU.subPorStation[r.station])));
  try{ if(OTP && OTP.rows) OTP.rows.forEach(r => add(r.station, juSubDe(r))); }catch(e){}
  try{ (LD_AGG || []).forEach(r => add(r.station, r.sub)); (LD_DET || []).forEach(r => add(r.station, r.sub)); }catch(e){}
  try{ (CO_ROWS || []).forEach(r => add(r.station, r.sub)); }catch(e){}
  try{ (BL_ROWS || []).forEach(r => add(r.station, r.sub)); }catch(e){}
  let salvas = [];
  try{ salvas = JSON.parse(localStorage.getItem("ju_stations_" + JU_SUB) || "[]"); }catch(e){}
  salvas = salvas.filter(st => !JU_FORA_STATION.test(st));
  salvas.forEach(st => set.add(st));
  const lista = [...set].sort();
  if(lista.length !== salvas.length){ try{ localStorage.setItem("ju_stations_" + JU_SUB, JSON.stringify(lista)); }catch(e){} }
  return lista;
}
function juMontarInd(def, s, dia, otpOk, ldOk){
  const o = { id:def.id, nome:def.nome, chave:juChave(dia, s.nome, def.id), ok:true, valor:"", cab:[], itens:[], nota:"" };
  if(def.id === "ns" || def.id === "pp"){
    if(!ldOk){ o.carregando = true; o.valor = "carregando…"; return o; }
    const l = def.id === "ns" ? s.ns : s.pp, lojas = new Set(l.map(r => r.loja));
    o.ok = !l.length;
    o.valor = o.ok ? "nenhuma ocorrência" : lojas.size + (lojas.size === 1 ? " loja" : " lojas");
    o.cab = ["Loja / DOP", "Nome", "Rota · Transportadora", def.id === "ns" ? "Justificativa do motorista" : "Motivo"];
    o.itens = l.map(r => [juDop(r.loja), (typeof ldNome === "function" && ldNome(r.loja)) || "—",
      [r.rota, typeof coTransp === "function" ? coTransp(r.transp) : r.transp].filter(Boolean).join(" · ") || "—", [r.just, r.raio].filter(Boolean).join(" · ") || "—"]);
  }
  else if(def.id === "otp"){
    if(!otpOk){ o.carregando = true; o.valor = "carregando…"; return o; }
    o.ok = !s.otp.length;
    o.valor = o.ok ? "nenhuma falha" : s.otp.length + (s.otp.length === 1 ? " falha" : " falhas");
    o.cab = ["DOP", "Shop", "Motorista · Transportadora", "Ocorrência"];
    o.itens = s.otp.map(r => [juDop(r.dop || r.pup), r.shop || JU.nomePorDop[juKey(r.dop)] || "—",
      [r.driver, typeof coTransp === "function" ? coTransp(r.transp) : r.transp].filter(Boolean).join(" · ") || "—", [r.occ, r.just].filter(Boolean).join(" · ") || "—"]);
  }
  else if(def.id === "al"){
    if(!AL_LOADED){ o.carregando = true; o.valor = "carregando…"; return o; }
    if(AL_DIAS.indexOf(dia) < 0){ o.valor = "—"; o.nota = "as alocações desse dia ainda não estão na base"; return o; }
    o.ok = !s.al.length;
    o.valor = o.ok ? "todas as rotas alocadas" : s.al.length + (s.al.length === 1 ? " rota não alocada" : " rotas não alocadas");
    o.cab = ["Rota", "Tipo", "Veículo (plano → real)", "Status", "Transportadora"];
    o.itens = s.al.map(r => [r.rota || "—", alTipo(r.tipo), (r.vPlan || "—") + " → " + (r.vReal || "—"), r.status || "—", r.transp || "—"]);
  }
  else if(def.id === "nss"){
    if(!NSS_LOADED){
      if(NSS_ERRO){ o.valor = "—"; o.nota = "não carregou: " + NSS_ERRO; return o; }
      o.carregando = true; o.valor = "carregando…"; return o;
    }
    const esp = s.nss.reduce((t,r) => t + r.espera, 0);
    o.ok = !s.nss.length;
    const semTrat = s.nss.filter(r => !r.resultado).length;
    o.valor = o.ok ? "nenhum caso" : s.nss.length + (s.nss.length === 1 ? " caso" : " casos") + " · " + juNum(esp) + " pedidos em espera · " + (semTrat ? semTrat + " sem tratativa do analista" : "todos tratados");
    if(!o.ok){ const fr = s.nss.filter(nssForaRaio).length; o.valor += " · " + fr + " fora do raio / " + (s.nss.length - fr) + " dentro"; }
    o.cab = ["Hora", "Driver · Transportadora", "Seller", "Raio", "Justificativa do motorista", "Pedidos em espera", "Resultado (analista)"];
    o.itens = s.nss.slice().sort((a,b) => b.hora.localeCompare(a.hora)).map(r => [r.hora || "—",
      [r.driver, typeof coTransp === "function" ? coTransp(r.transp) : r.transp].filter(Boolean).join(" · ") || "—", r.seller || "—", nssRaioTxt(r), r.just || "—", juNum(r.espera), nssStatus(r) + (r.justAnalista ? " — " + r.justAnalista : "")]);
  }
  else if(def.id === "lt"){
    const ltDia = JU.lt[dia] || [];
    if(ltDia.erro){ o.nota = "não carregou: " + ltDia.erro; o.valor = "—"; return o; }
    if(ltDia.aviso){ o.nota = ltDia.aviso; o.valor = "—"; return o; }
    let ord = 0, tempo = 0; const porDop = {};
    s.ltRows.forEach(r => {
      ord += +r.orders || 0; tempo += +r.tempo || 0;
      const id = r.id || r.dop || "—";
      const g = porDop[id] || (porDop[id] = { id, nome: r.nome || JU.nomePorDop[juKey(id)] || "", ord:0, tempo:0 });
      g.ord += +r.orders || 0; g.tempo += +r.tempo || 0;
    });
    if(!ord){ o.valor = "sem pedidos no dia"; return o; }
    const lead = tempo / ord;
    o.ok = Math.floor(lead) <= JU_META_LT;   // 9,xx h ainda é meta; 10h+ estoura
    o.valor = juHoras(lead) + " · meta " + JU_META_LT + "h (até " + JU_META_LT + ",99h)";
    // base nova (speed bd) vem por station, sem DOP: mostra a abertura por canal
    const porStation = s.ltRows.length && s.ltRows.every(r => String(r.id) === String(r.station));
    if(!o.ok && porStation){
      const porCanal = {};
      s.ltRows.forEach(r => { const g = porCanal[r.canal || "—"] || (porCanal[r.canal || "—"] = { canal: r.canal || "—", ord:0, tempo:0 });
        g.ord += +r.orders || 0; g.tempo += +r.tempo || 0; });
      o.cab = ["Canal", "Lead time", "Pedidos"];
      o.itens = Object.values(porCanal).filter(g => g.ord > 0).map(g => Object.assign(g, { lead: g.tempo / g.ord }))
        .sort((a,b) => b.lead - a.lead).map(g => [g.canal, juHoras(g.lead), juNum(g.ord)]);
    }
    else if(!o.ok){
      o.cab = ["DOP", "Agência", "Lead time", "Pedidos"];
      o.itens = Object.values(porDop).filter(g => g.ord > 0).map(g => Object.assign(g, { lead: g.tempo / g.ord }))
        .sort((a,b) => b.lead - a.lead).slice(0, JU_N_OFENSORES).map(g => [juDop(g.id), g.nome || "—", juHoras(g.lead), juNum(g.ord)]);
    }
  }
  else if(def.id === "sd"){
    if(!s.out){ o.valor = "sem pickup no dia"; return o; }
    const v = s.sd / s.out;
    const metaSd = juMetaSd(s.nome);
    o.ok = v > metaSd;
    o.valor = juPct(v) + " · target acima de " + Math.round(metaSd * 100) + "%";
    if(!o.ok){
      const bips = (JU.sd[dia] && JU.sd[dia].bips) || { drv:"", dop:"" };
      const temHora = !!(bips.drv || bips.dop);
      o.cab = ["DOP", "Agência · Responsável", "Fora do Same Day", "Inbound pós-coleta", "Next day"]
        .concat(temHora ? ["Coleta (bip motorista)", "Última bipagem DOP", "Diagnóstico"] : []);
      o.itens = s.linhasSd.map(r => ({ r, fora: (+r.outD || 0) - (+r.sdD || 0) })).filter(x => x.fora > 0)
        .sort((a,b) => b.fora - a.fora).slice(0, JU_N_OFENSORES)
        .map(x => [juDop(x.r.id), (x.r.nome || "—") + (x.r.resp ? " · " + x.r.resp : ""), juNum(x.fora) + " pacotes", juNum(+x.r.posColD || 0), juNum(+x.r.nextD || 0)]
          .concat(temHora ? [bips.drv ? juHoraTxt(x.r[bips.drv]) : "—", bips.dop ? juHoraTxt(x.r[bips.dop]) : "—", juDiagSd(x.r, bips)] : []));
      if(temHora) o.exportExtra = l => ["coleta " + l[5], "último bip DOP " + l[6], l[7]].filter(t => !/—$/.test(t));
      if(!temHora) o.nota = "os horários de bip não vieram na base do Same Day desse dia";
    }
  }
  return o;
}

// ---- render ----
function juAtiva(){ const s = document.getElementById("sec-justificativas"); return s && s.classList.contains("active"); }
function juRender(){
  if(!JU.liberado || !JU.dia || !JU.sd[JU.dia] || !juAtiva()) return;
  const ests = juMontarDia(JU.dia);
  JU.ultimo = ests;
  juRenderDias(); juRenderAviso(); juRenderKpis(ests); juRenderSdSub(); juRenderEstacoes(ests);
  const p = juPendencias(ests);
  document.getElementById("ju-subtitle").textContent = "— " + JU_SUB + " · " + fmtDiaBR(JU.dia) + " · " + (p.total ? (p.total - p.pend) + " de " + p.total + " justificadas" : "nada a justificar");
}
function juPendencias(ests){
  let total = 0, pend = 0;
  ests.forEach(s => s.inds.forEach(i => { if(!i.ok && !i.carregando){ total++; if(!JU.just[i.chave]) pend++; } }));
  return { total, pend };
}
function juRenderDias(){
  const dias = JU.diasDisp.slice(-JU_DIAS_ABAS);
  if(JU.dia && !dias.includes(JU.dia)) dias.push(JU.dia);
  dias.sort();
  const qtd = d => Object.keys(JU.just).filter(k => k.startsWith(d + "|")).length;
  document.getElementById("ju-dias").innerHTML = dias.map(d => {
    let st = "", cls = "";
    if(d === JU.dia && JU.ultimo){ const p = juPendencias(JU.ultimo); st = p.pend ? p.pend + (p.pend === 1 ? " pendente" : " pendentes") : "Completo"; cls = p.pend ? "pend" : "ok"; }
    else { const n = qtd(d); st = n ? n + (n === 1 ? " justificativa" : " justificativas") : "abrir"; }
    return `<button type="button" class="ju-dia${d === JU.dia ? " ativo" : ""}" data-judia="${d}"><span class="ds">${JU_SEMANA[juDow(d)]}</span><span class="dd">${fmtDiaBR(d)}</span><span class="dst ${cls}">${st}</span></button>`;
  }).join("") + `<label class="ju-dia-outra"><span>Outra data</span><input type="date" id="ju-outra" value="${JU.dia}" min="${JU.diasDisp[0] || ""}" max="${JU.diasDisp[JU.diasDisp.length-1] || ""}"></label>`;
  document.querySelectorAll("#ju-dias [data-judia]").forEach(b => b.onclick = () => { if(b.dataset.judia !== JU.dia) juAbrirDia(b.dataset.judia); });
  document.getElementById("ju-outra").onchange = e => { if(e.target.value) juAbrirDia(e.target.value); };
}
function juRenderAviso(){
  const a = [];
  if(JU.justErro) a.push(`<div class="ju-aviso erro">⚠ Não consegui ler as justificativas salvas (${esc(JU.justErro)}).</div>`);
  if(!(OTP && OTP.rows) || !LD_LOADED) a.push(`<div class="ju-aviso">Carregando OTP e Desempenho por Loja (No Show 3PL / Partial Pickup)… pode levar até 1 minuto.</div>`);
  document.getElementById("ju-aviso").innerHTML = a.join("");
}
function juRenderKpis(ests){
  const p = juPendencias(ests);
  const rsSub = JU.sd[JU.dia] || [];
  const out = rsSub.reduce((t,r) => t + (+r.outD || 0), 0), sd = rsSub.reduce((t,r) => t + (+r.sdD || 0), 0);
  const abaixo = ests.filter(s => s.out && s.sd / s.out <= juMetaSd(s.nome)).length;
  const conta = id => { let n = 0, st = 0; ests.forEach(s => { const i = s.inds.find(x => x.id === id); if(i && !i.ok && i.itens.length){ n += new Set(i.itens.map(x => x[0])).size; st++; } }); return { n, st }; };
  const ns = conta("ns"), pp = conta("pp"), ot = conta("otp"), al = conta("al");
  const ld = LD_LOADED, otp = OTP && OTP.rows;
  const plural = (n, a, b) => n + " " + (n === 1 ? a : b);
  const k = [
    { l:"Justificativas", v: p.total ? (p.total - p.pend) + " de " + p.total : "—", s: p.pend ? p.pend + " ainda pendentes" : (p.total ? "todas respondidas" : "nada a justificar"), c: p.pend ? "crit" : "ok" },
    { l:"Same Day " + JU_SUB, v: out ? juPct(sd / out) : "—", s: abaixo ? plural(abaixo, "station abaixo", "stations abaixo") + " da própria meta · meta da " + JU_SUB + ": " + Math.round(JU_META_SD_SUB*100) + "%" : "todas na meta · meta da " + JU_SUB + ": " + Math.round(JU_META_SD_SUB*100) + "%", c: out ? (sd / out > JU_META_SD_SUB ? "ok" : "crit") : "" },
    { l:"No Show 3PL", v: ld ? juNum(ns.n) : "…", s: !ld ? "carregando" : ns.n ? "lojas em " + plural(ns.st, "station", "stations") : "nenhuma ocorrência" },
    { l:"Partial Pickup", v: ld ? juNum(pp.n) : "…", s: !ld ? "carregando" : pp.n ? "lojas em " + plural(pp.st, "station", "stations") : "nenhuma ocorrência" },
    { l:"Rotas não alocadas", v: AL_LOADED ? juNum(al.n) : "…", s: !AL_LOADED ? "carregando" : al.n ? "em " + plural(al.st, "station", "stations") : "todas alocadas", c: AL_LOADED && al.n ? "crit" : "" },
    { l:"Tratativas de NSS", v: NSS_LOADED ? juNum(ests.reduce((t,s) => t + s.nss.length, 0)) : "…", s: !NSS_LOADED ? (NSS_ERRO ? "não carregou" : "carregando") : (() => { const q = ests.filter(s => s.nss.length).length, e = ests.reduce((t,s) => t + s.nss.reduce((a,r) => a + r.espera, 0), 0); return q ? "em " + plural(q, "station", "stations") + " · " + juNum(e) + " pedidos em espera" : "nenhum caso"; })(), c: NSS_LOADED && ests.some(s => s.nss.length) ? "crit" : "" },
    { l:"Falha de OTP", v: otp ? juNum(ests.reduce((t,s) => t + s.otp.length, 0)) : "…", s: !otp ? "carregando" : ot.st ? "em " + plural(ot.st, "station", "stations") : "nenhuma falha" }
  ];
  document.getElementById("ju-kpis").innerHTML = k.map(x => `<div class="kpi"><div class="kpi-label">${x.l}</div><div class="kpi-value ju-v-${x.c || ""}">${x.v}</div><div class="kpi-delta">${x.s}</div></div>`).join("");
}
function juRenderSdSub(){
  const el = document.getElementById("ju-sdsub"), rs = JU.sd[JU.dia] || [];
  const out = rs.reduce((t,r) => t + (+r.outD || 0), 0), sd = rs.reduce((t,r) => t + (+r.sdD || 0), 0);
  if(!out){ el.innerHTML = `<div class="sd-hint">Sem dados de Same Day para ${fmtDiaBR(JU.dia)}.</div>`; return; }
  const v = sd / out;
  const top = rs.map(r => ({ r, fora: (+r.outD || 0) - (+r.sdD || 0) })).filter(x => x.fora > 0).sort((a,b) => b.fora - a.fora).slice(0, JU_N_OFENSORES);
  el.innerHTML = `
    <div class="ju-sdnum"><div class="l">Same Day · ${JU_SUB}</div><div class="v">${juPct(v)}</div>
      <div class="m ${v > JU_META_SD_SUB ? "ok" : "crit"}">${v > JU_META_SD_SUB ? "Acima" : "Abaixo"} da meta de ${Math.round(JU_META_SD_SUB*100)}%</div>
      <div class="ju-trilho"><div class="enc" style="width:${Math.min(100, v*100).toFixed(1)}%"></div><div class="meta" style="left:${JU_META_SD_SUB*100}%"></div></div></div>
    <div class="ju-ofens"><div class="ju-ofens-t">${JU_N_OFENSORES} maiores ofensores do dia · <span>${juNum(top.reduce((t,x) => t + x.fora, 0))} pacotes fora do Same Day</span></div>
      <div class="ju-ofens-g">${top.map(x => `<div class="ju-ofens-i"><span><b>${esc(x.r.nome || "—")}</b> <span class="sd-hint">${esc(juDop(x.r.id))}</span></span><span class="p">${juNum(x.fora)} pac.</span></div>`).join("") || '<div class="sd-hint">Nenhum pacote fora do Same Day.</div>'}</div></div>`;
}
function juRenderEstacoes(ests){
  const filtrar = JU.filtro === "pendentes";
  // filtro de Station (lista na ordem de volume, com as pendências de cada uma)
  const selSt = document.getElementById("ju-f-station");
  if(selSt){
    if(JU.station && !ests.some(s => s.nome === JU.station)) JU.station = "";
    selSt.innerHTML = '<option value="">Todas</option>' + ests.map(s => {
      const p = s.inds.filter(x => !x.ok && !x.carregando && !JU.just[x.chave]).length;
      return `<option value="${esc(s.nome)}"${s.nome === JU.station ? " selected" : ""}>${esc(s.nome)}${p ? " · " + p + (p === 1 ? " pendente" : " pendentes") : " · ok"}</option>`;
    }).join("");
  }
  const html = ests.map((s, i) => {
    if(JU.station && s.nome !== JU.station) return "";
    const pendSt = s.inds.filter(x => !x.ok && !x.carregando && !JU.just[x.chave]).length;
    const inds = filtrar ? s.inds.filter(x => !x.ok && !x.carregando && (!JU.just[x.chave] || JU.editando[x.chave])) : s.inds;
    if(filtrar && !inds.length) return "";
    return `<section class="card ju-st">
      <div class="ju-st-topo">
        <div class="ju-st-id"><div class="ju-st-pos">${i + 1}</div><div>
          <div class="ju-st-nome">${esc(s.nome)}</div>
          <div class="sd-hint">${s.out ? juNum(s.out) + " pacotes coletados · Same Day " + juPct(s.sd / s.out) : "sem pickup registrado no dia"}</div></div></div>
        <span class="ju-tag grande ${pendSt ? "pend" : "ok"}">${pendSt ? pendSt + (pendSt === 1 ? " pendente" : " pendentes") : "Tudo justificado"}</span>
      </div>
      ${inds.map(juRenderInd).join("")}
      ${filtrar ? "" : juRenderAlin(s.nome) + juRenderNovo(s.nome)}
    </section>`;
  }).join("");
  document.getElementById("ju-estacoes").innerHTML = html || `<div class="empty-state">${ests.length ? (JU.station ? "Tudo justificado no " + esc(JU.station) + " neste dia. 🎉" : "Tudo justificado neste dia. 🎉") : "Nenhuma station da " + JU_SUB + " com dados em " + fmtDiaBR(JU.dia) + "."}</div>`;
  juLigar();
}
function juQuando(s){ const m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2}) (\d{2}:\d{2})/); return m ? m[3] + "/" + m[2] + " às " + m[4] : (s || ""); }
function juRespPadrao(){ try{ return localStorage.getItem("ju_resp") || ""; }catch(e){ return ""; } }
function juRenderInd(i){
  const j = JU.just[i.chave], ed = !!JU.editando[i.chave];
  const est = i.carregando ? "" : i.ok ? "ok" : (j && !ed ? "just" : "pend");
  const tag = i.carregando ? "" : i.ok ? "Dentro da meta" : (j && !ed ? (i.extra ? "Indicador extra · justificado" : "Justificado") : "Pendente");
  let c = "";
  if(i.nota) c += `<div class="sd-hint">⚠ ${esc(i.nota)}</div>`;
  if(!i.ok && i.itens.length){
    const ab = JU.abertos[i.chave], vis = ab ? i.itens : i.itens.slice(0, JU_LIM_LINHAS);
    c += `<div class="table-wrap ju-tab"><table class="data"><thead><tr>${i.cab.map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>`
      + vis.map(l => `<tr>${l.map((x, n) => `<td${n === 0 ? ' style="font-weight:600"' : ""}>${esc(x)}</td>`).join("")}</tr>`).join("") + `</tbody></table></div>`
      + (i.itens.length > JU_LIM_LINHAS ? `<div class="card-expand-btn" data-juabrir="${esc(i.chave)}">${ab ? "− mostrar menos" : "+ ver todas as " + i.itens.length + " linhas"}</div>` : "");
  }
  if(!i.ok && !i.carregando){
    if(j && !ed){
      c += `<div class="ju-feito"><div class="ju-feito-txt"><div class="t">${esc(j.texto)}</div>
        <div class="q">Justificado por ${esc(j.resp)} · ${esc(juQuando(j.em))}${j.temHistorico ? " · editado" : ""}</div></div>
        <button type="button" class="ju-btn-ed" data-jueditar="${esc(i.chave)}">Editar</button></div>`;
    } else {
      const r = JU.rascunho[i.chave] || {};
      const t = r.t != null ? r.t : (j ? j.texto : ""), rp = r.r != null ? r.r : (j ? j.resp : juRespPadrao());
      c += `<form class="ju-form" data-juchave="${esc(i.chave)}">
        <label>Justificativa<textarea name="t" rows="2" maxlength="2000" placeholder="O que aconteceu e qual ação foi tomada">${esc(t)}</textarea></label>
        <div class="ju-form-linha">
          <label>Responsável pela justificativa<input name="r" list="ju-analistas" placeholder="Seu nome" value="${esc(rp)}" autocomplete="off"></label>
          <button type="submit" class="theme-btn primary">Salvar justificativa</button>
          ${ed ? `<button type="button" class="theme-btn" data-jucancelar="${esc(i.chave)}">Cancelar</button>` : ""}
          <span class="ju-form-aviso"></span>
        </div></form>`;
    }
  }
  return `<div class="ju-ind"><div class="ju-ind-topo">
      <div class="ju-ind-id"><span class="ju-farol ${est}"></span><span class="ju-ind-nome">${esc(i.nome)}</span><span class="ju-ind-val">${esc(i.valor)}</span></div>
      ${tag ? `<span class="ju-tag ${est}">${tag}</span>` : ""}</div>${c}</div>`;
}
// Alinhamentos da station no dia (texto livre + responsável), salvos com indicador = "alinhamentos"
function juRenderAlin(station){
  const k = juChave(JU.dia, station, "alinhamentos"), j = JU.just[k];
  if(!JU.alin[station]){
    if(!j) return "";
    return `<div class="ju-ind ju-alin"><div class="ju-ind-topo"><div class="ju-ind-id"><span class="ju-alin-ico" aria-hidden="true">✎</span><span class="ju-ind-nome">Alinhamentos</span></div></div>
      <div class="ju-alin-box"><div class="ju-feito-txt"><div class="t">${esc(j.texto)}</div>
        <div class="q">Registrado por ${esc(j.resp)} · ${esc(juQuando(j.em))}${j.temHistorico ? " · editado" : ""}</div></div>
        <button type="button" class="ju-btn-ed" data-jualin="${esc(station)}">Editar</button></div></div>`;
  }
  const r = JU.rascunho[k] || {};
  const t = r.t != null ? r.t : (j ? j.texto : ""), rp = r.r != null ? r.r : (j ? j.resp : juRespPadrao());
  return `<div class="ju-ind ju-alin"><div class="ju-ind-topo"><div class="ju-ind-id"><span class="ju-alin-ico" aria-hidden="true">✎</span><span class="ju-ind-nome">Alinhamentos</span></div></div>
    <form class="ju-form ju-form-alin" data-jualin-form="${esc(station)}" data-juchave="${esc(k)}">
      <label>O que foi alinhado<textarea name="t" rows="3" maxlength="2000" placeholder="Ex.: alinhado com a transportadora reforço de rota no sábado; seller orientado a separar os pacotes…">${esc(t)}</textarea></label>
      <div class="ju-form-linha">
        <label>Responsável<input name="r" list="ju-analistas" placeholder="Seu nome" value="${esc(rp)}" autocomplete="off"></label>
        <button type="submit" class="theme-btn primary">Salvar alinhamento</button>
        <button type="button" class="theme-btn" data-jualin-cancelar="${esc(station)}">Cancelar</button>
        <span class="ju-form-aviso"></span>
      </div></form></div>`;
}
function juRenderNovo(station){
  const temAlin = !!JU.just[juChave(JU.dia, station, "alinhamentos")] || JU.alin[station];
  const btnAlin = temAlin ? "" : `<button type="button" class="ju-btn-add ju-btn-alin" data-jualin="${esc(station)}">✎ Alinhamentos</button>`;
  if(!JU.novos[station]) return `<div class="ju-ind ju-add"><div class="ju-add-botoes">${btnAlin}<button type="button" class="ju-btn-add" data-junovo="${esc(station)}">+ Adicionar indicador</button></div></div>`;
  const r = JU.rascunho["novo|" + station] || {};
  return `<div class="ju-ind"><form class="ju-form" data-junovo-form="${esc(station)}">
    <div class="ju-form-linha">
      <label style="flex:1 1 240px">Indicador<input name="n" maxlength="80" placeholder="Ex.: Mis-scan, Stuck, FIFO…" value="${esc(r.n || "")}" autocomplete="off"></label>
      <label style="flex:1 1 200px">Resultado (opcional)<input name="v" maxlength="120" placeholder="Ex.: 12 pacotes, 3,4%" value="${esc(r.v || "")}" autocomplete="off"></label>
    </div>
    <label>Justificativa<textarea name="t" rows="2" maxlength="2000" placeholder="O que aconteceu e qual ação foi tomada">${esc(r.t || "")}</textarea></label>
    <div class="ju-form-linha">
      <label>Responsável pela justificativa<input name="r" list="ju-analistas" placeholder="Seu nome" value="${esc(r.r != null ? r.r : juRespPadrao())}" autocomplete="off"></label>
      <button type="submit" class="theme-btn primary">Salvar indicador</button>
      <button type="button" class="theme-btn" data-junovo-cancelar="${esc(station)}">Cancelar</button>
      <span class="ju-form-aviso"></span>
    </div></form></div>`;
}
function juLigar(){
  const box = document.getElementById("ju-estacoes");
  box.querySelectorAll("[data-juabrir]").forEach(b => b.onclick = () => { const k = b.dataset.juabrir; JU.abertos[k] = !JU.abertos[k]; juRender(); });
  box.querySelectorAll("[data-jueditar]").forEach(b => b.onclick = () => { JU.editando[b.dataset.jueditar] = true; juRender(); });
  box.querySelectorAll("[data-jucancelar]").forEach(b => b.onclick = () => { delete JU.editando[b.dataset.jucancelar]; delete JU.rascunho[b.dataset.jucancelar]; juRender(); });
  box.querySelectorAll("[data-junovo]").forEach(b => b.onclick = () => {
    JU.novos[b.dataset.junovo] = true; juRender();
    const f = [...box.querySelectorAll("form[data-junovo-form]")].find(x => x.dataset.junovoForm === b.dataset.junovo); if(f) f.elements.n.focus();
  });
  box.querySelectorAll("[data-jualin]").forEach(b => b.onclick = () => {
    JU.alin[b.dataset.jualin] = true; juRender();
    const f = [...box.querySelectorAll("form[data-jualin-form]")].find(x => x.dataset.jualinForm === b.dataset.jualin); if(f) f.elements.t.focus();
  });
  box.querySelectorAll("[data-jualin-cancelar]").forEach(b => b.onclick = () => { const st = b.dataset.jualinCancelar; delete JU.alin[st]; delete JU.rascunho[juChave(JU.dia, st, "alinhamentos")]; juRender(); });
  box.querySelectorAll("[data-junovo-cancelar]").forEach(b => b.onclick = () => { const s = b.dataset.junovoCancelar; delete JU.novos[s]; delete JU.rascunho["novo|" + s]; juRender(); });
  box.querySelectorAll("form[data-juchave], form[data-junovo-form]").forEach(f => {
    const k = f.dataset.juchave || ("novo|" + f.dataset.junovoForm);
    ["n","v","t","r"].forEach(c => { const el = f.elements[c]; if(el) el.oninput = () => { (JU.rascunho[k] = JU.rascunho[k] || {})[c] = el.value; }; });
    f.onsubmit = ev => { ev.preventDefault(); juSalvar(f); };
  });
}
async function juSalvar(f){
  const E = f.elements, aviso = f.querySelector(".ju-form-aviso"), btn = f.querySelector("button[type=submit]");
  const novo = !!f.dataset.junovoForm, txtBtn = btn.textContent;
  let k, station, ind, valor = "";
  if(novo){
    station = f.dataset.junovoForm;
    const nome = E.n.value.trim().replace(/\|/g, "/");
    if(!nome){ aviso.textContent = "Dê um nome ao indicador."; E.n.focus(); return; }
    if(JU_INDS.some(d => d.nome.toLowerCase() === nome.toLowerCase())){ aviso.textContent = "Esse indicador já existe no bloco."; E.n.focus(); return; }
    ind = "x:" + nome; valor = E.v.value.trim(); k = juChave(JU.dia, station, ind);
    if(JU.just[k]){ aviso.textContent = "Esse indicador já foi adicionado nesta station — use Editar nele."; return; }
  } else {
    k = f.dataset.juchave; const p = k.split("|"); station = p[2]; ind = p.slice(3).join("|");
    if(ind.startsWith("x:") && JU.just[k]) valor = JU.just[k].valor || "";
  }
  const texto = E.t.value.trim(), resp = E.r.value.trim();
  if(!texto){ aviso.textContent = "Escreva a justificativa."; E.t.focus(); return; }
  if(!resp){ aviso.textContent = "Coloque o seu nome."; E.r.focus(); return; }
  btn.disabled = true; btn.textContent = "Salvando…"; aviso.textContent = "";
  try{
    const data = k.split("|")[0];
    const json = await juApiComRetentativa(
      { tipo:"justsalvar", pin:JU.pin, data, sub:JU_SUB, station, ind, valor, texto, resp },
      n => { btn.textContent = "Salvando… (tentativa " + n + ")"; aviso.textContent = "Servidor ocupado atualizando as bases, tentando de novo…"; }
    );
    aviso.textContent = "";
    if(!json || !json.item) throw new Error(JU_SEM_ROTA.replace("justlistar", "justsalvar"));
    JU.just[k] = json.item; JU.analistas.add(resp); juAtualizarAnalistas();
    try{ localStorage.setItem("ju_resp", resp); }catch(e){}
    delete JU.editando[k]; delete JU.rascunho[k];
    if(novo){ delete JU.novos[station]; delete JU.rascunho["novo|" + station]; }
    if(f.dataset.jualinForm) delete JU.alin[f.dataset.jualinForm];
    juRender();
  } catch(err){
    if(err.pin){ juMostrarGate("A senha mudou. Digite a nova senha."); return; }
    btn.disabled = false; btn.textContent = txtBtn; aviso.textContent = "Não salvou: " + err.message;
  }
}
function juAtualizarAnalistas(){
  const dl = document.getElementById("ju-analistas");
  if(dl) dl.innerHTML = [...JU.analistas].filter(Boolean).sort((a,b) => a.localeCompare(b, "pt-BR")).map(a => `<option value="${esc(a)}">`).join("");
}
// Resumo do dia: relatório organizado (HTML com estilos na linha, para colar
// no Docs/e-mail mantendo a formatação) + versão em texto simples.
function juResumo(){
  const ests = JU.ultimo || [], rs = JU.sd[JU.dia] || [];
  const out = rs.reduce((t,r) => t + (+r.outD || 0), 0), sd = rs.reduce((t,r) => t + (+r.sdD || 0), 0);
  const e = v => esc(v);
  const VERM = "#c0281b", CINZA = "#6b6a65", LARANJA = "#ee4d2d";
  const dataTxt = fmtDiaBR(JU.dia) + "/" + JU.dia.slice(0,4);
  const p = juPendencias(ests);
  const H = [], T = [];
  const sdOk = out && sd / out > JU_META_SD_SUB;
  H.push(`<div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#1a1a1a;line-height:1.45">`);
  H.push(`<div style="font-size:18px;font-weight:bold;color:${LARANJA};margin:0 0 2px">Justificativas · Sub-regional ${e(JU_SUB)} · ${dataTxt}</div>`);
  T.push("JUSTIFICATIVAS · SUB-REGIONAL " + JU_SUB + " · " + dataTxt);
  if(out){
    H.push(`<div style="margin:0 0 2px">Same Day ${e(JU_SUB)}: <b style="color:${sdOk ? "#0a7a0a" : VERM}">${juPct(sd / out)}</b> <span style="color:${CINZA}">(target acima de ${Math.round(JU_META_SD_SUB*100)}%)</span></div>`);
    T.push("Same Day " + JU_SUB + ": " + juPct(sd / out) + " (target acima de " + Math.round(JU_META_SD_SUB*100) + "%)");
  }
  H.push(`<div style="color:${CINZA};margin:0 0 14px">${p.total ? (p.total - p.pend) + " de " + p.total + " indicadores justificados" + (p.pend ? ` · <b style="color:${VERM}">${p.pend} pendente${p.pend === 1 ? "" : "s"}</b>` : "") : "Nenhum indicador fora da meta"}</div>`);
  if(p.total) T.push((p.total - p.pend) + " de " + p.total + " justificados" + (p.pend ? " · " + p.pend + " pendente(s)" : ""));

  let algum = false;
  ests.forEach(st => {
    const prob = st.inds.filter(i => !i.ok && !i.carregando);
    const alin = JU.just[juChave(JU.dia, st.nome, "alinhamentos")];
    if(!prob.length && !alin) return;
    algum = true;
    const sdSt = st.out ? juPct(st.sd / st.out) : "—";
    H.push(`<div style="margin:16px 0 6px;padding:0 0 4px;border-bottom:2px solid ${LARANJA}"><span style="font-size:15px;font-weight:bold">${e(st.nome)}</span> <span style="color:${CINZA}">· ${st.out ? juNum(st.out) + " pacotes coletados · Same Day " + sdSt : "sem pickup no dia"}</span></div>`);
    T.push("", "━━ " + st.nome + " — " + (st.out ? juNum(st.out) + " pacotes · Same Day " + sdSt : "sem pickup no dia"));
    prob.forEach(i => {
      const j = JU.just[i.chave];
      H.push(`<div style="margin:10px 0 0"><b>${e(i.nome)}</b>${i.valor ? ` <span style="color:${CINZA}">— ${e(i.valor)}</span>` : ""}</div>`);
      T.push("", "▸ " + i.nome + (i.valor ? " — " + i.valor : ""));
      if(i.itens.length){
        const lista = i.itens.slice(0, i.id === "sd" || i.id === "lt" ? JU_N_OFENSORES : 10);
        H.push(`<ul style="margin:4px 0 4px 18px;padding:0">` + lista.map(l => {
          const extra = [l[1], l[2]].concat(i.exportExtra ? i.exportExtra(l) : []).filter(x => x && x !== "—");
          return `<li style="margin:1px 0"><b>${e(l[0])}</b>${extra.length ? " — " + extra.map(e).join(" · ") : ""}</li>`;
        }).join("") + (i.itens.length > lista.length ? `<li style="margin:1px 0;color:${CINZA}">+ ${i.itens.length - lista.length} outras</li>` : "") + `</ul>`);
        lista.forEach(l => { const extra = [l[1], l[2]].concat(i.exportExtra ? i.exportExtra(l) : []).filter(x => x && x !== "—"); T.push("   • " + l[0] + (extra.length ? " — " + extra.join(" · ") : "")); });
        if(i.itens.length > lista.length) T.push("   • + " + (i.itens.length - lista.length) + " outras");
      }
      if(j){
        H.push(`<div style="margin:4px 0 0;color:${VERM}"><b>Justificativa:</b> ${e(j.texto).replace(/\n/g, "<br>")}</div>`);
        H.push(`<div style="color:${CINZA};font-size:12px">Justificado por ${e(j.resp)} · ${e(juQuando(j.em))}</div>`);
        T.push("   Justificativa: " + j.texto.replace(/\n+/g, " "), "   (" + j.resp + " · " + juQuando(j.em) + ")");
      } else {
        H.push(`<div style="margin:4px 0 0"><span style="background:${VERM};color:#fff;font-weight:bold;font-size:11px;padding:2px 7px;border-radius:4px">PENDENTE DE JUSTIFICATIVA</span></div>`);
        T.push("   ⚠ PENDENTE DE JUSTIFICATIVA");
      }
    });
    if(alin){
      H.push(`<div style="margin:10px 0 0"><b>Alinhamentos</b></div><div style="margin:2px 0 0">${e(alin.texto).replace(/\n/g, "<br>")}</div><div style="color:${CINZA};font-size:12px">Registrado por ${e(alin.resp)} · ${e(juQuando(alin.em))}</div>`);
      T.push("", "▸ Alinhamentos", "   " + alin.texto.replace(/\n+/g, " "), "   (" + alin.resp + " · " + juQuando(alin.em) + ")");
    }
  });
  if(!algum){ H.push(`<div style="margin:14px 0 0;color:#0a7a0a;font-weight:bold">Todas as stations dentro da meta.</div>`); T.push("", "Todas as stations dentro da meta."); }
  H.push(`</div>`);
  return { html: H.join(""), texto: T.join("\n") };
}
(function(){
  const $ = id => document.getElementById(id);
  if(!$("sec-justificativas")) return;
  $("ju-gate-form").addEventListener("submit", ev => { ev.preventDefault(); juEntrar($("ju-pin").value.trim()); });
  $("ju-pin").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4); if(e.target.value.length === 4) juEntrar(e.target.value); });
  $("ju-f-station").addEventListener("change", e => { JU.station = e.target.value; try{ sessionStorage.setItem("ju_station", JU.station); }catch(err){} juRender(); });
  $("ju-sair").addEventListener("click", () => { JU.pin = ""; try{ sessionStorage.removeItem("ju_pin"); }catch(e){} juMostrarGate(""); });
  $("ju-refresh").addEventListener("click", () => {
    if(!JU.dia) return;
    delete JU.sd[JU.dia]; delete JU.lt[JU.dia]; delete SD_CACHE_DATAS[JU.dia + "_" + JU.dia]; delete LT_CACHE[JU.dia + "_" + JU.dia];
    juCarregarJust(); loadOtp(true); juAbrirDia(JU.dia);
  });
  document.querySelectorAll(".ju-pill[data-juf]").forEach(b => b.addEventListener("click", () => {
    JU.filtro = b.dataset.juf; document.querySelectorAll(".ju-pill[data-juf]").forEach(x => x.classList.toggle("ativo", x === b)); juRender();
  }));
  $("ju-btn-resumo").addEventListener("click", () => { $("ju-modal-tit").textContent = "Resumo do dia · " + fmtDiaBR(JU.dia); JU.resumo = juResumo(); $("ju-resumo-txt").innerHTML = JU.resumo.html; $("ju-modal").hidden = false; });
  $("ju-modal-fechar").addEventListener("click", () => { $("ju-modal").hidden = true; });
  $("ju-modal").addEventListener("click", e => { if(e.target === $("ju-modal")) $("ju-modal").hidden = true; });
  $("ju-copiar").addEventListener("click", async () => {
    const b = $("ju-copiar");
    try{
      const r = JU.resumo || juResumo();
      if(window.ClipboardItem && navigator.clipboard.write){
        await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([r.html], {type:"text/html"}), "text/plain": new Blob([r.texto], {type:"text/plain"}) })]);
      } else await navigator.clipboard.writeText(r.texto);
      b.textContent = "Copiado ✓";
    }
    catch(e){ const r = document.createRange(); r.selectNodeContents($("ju-resumo-txt")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = "Selecionado — Ctrl+C"; }
    setTimeout(() => { b.textContent = "Copiar relatório"; }, 2000);
  });
  $("ju-imprimir").addEventListener("click", () => { document.body.classList.add("ju-imprimindo"); window.print(); setTimeout(() => document.body.classList.remove("ju-imprimindo"), 500); });
})();
