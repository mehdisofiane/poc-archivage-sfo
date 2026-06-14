/* Interactions : diagramme cliquable + onglets */
document.addEventListener('DOMContentLoaded', function () {

  /* ---- Diagramme d'architecture : noeuds cliquables ---- */
  var detail = document.getElementById('diagram-detail');
  var nodes = document.querySelectorAll('.node');
  var infos = {
    exchange: "<b>Boîtes aux lettres de service (Exchange Online)</b> — Point d'entrée historique. Malgré la bascule vers Salesforce, des mails continuent d'arriver ici. Un sous-dossier <b>« BackUp SFO »</b> centralise les mails entrants à analyser.",
    fabric: "<b>Dataflows Gen1 (Microsoft Fabric)</b> — Connectés directement aux boîtes Exchange. Ils extraient quotidiennement les métadonnées des mails du dossier « BackUp SFO » (expéditeur, objet, date, ID de message).",
    salesforce: "<b>Salesforce</b> — Cible métier de la migration. Les demandes y sont créées et traitées par les services Recouvrement / Contentieux et Encaissement.",
    databricks: "<b>Datalake (Databricks)</b> — Reçoit l'intégralité des données Salesforce. Sert de source de vérité pour savoir quels mails ont bien généré une demande dans Salesforce.",
    model: "<b>Modèle sémantique isolé</b> — Croise les flux Exchange (Fabric) et Salesforce (Databricks). Il classe chaque mail : <b>Rejets SFO</b> (Outlook uniquement) ou <b>présent sur les deux</b> (à archiver).",
    powerbi: "<b>Power BI</b> — Restitution managériale et direction : volumes de rejets, taux de doublons, suivi par boîte de service, qualité de la bascule Salesforce.",
    automate: "<b>Power Automate (cible du POC)</b> — Flux planifié quotidien : interroge le modèle sémantique, récupère les mails présents sur Outlook ET Salesforce, puis les déplace automatiquement vers le dossier <b>« Traités SFO »</b> de chaque boîte."
  };
  function setActive(key, el){
    nodes.forEach(function(n){n.classList.remove('active')});
    if(el) el.classList.add('active');
    detail.innerHTML = infos[key] || '';
  }
  nodes.forEach(function(n){
    n.addEventListener('click', function(){ setActive(n.dataset.node, n); });
    n.addEventListener('keypress', function(e){ if(e.key==='Enter') setActive(n.dataset.node, n); });
  });
  // état initial
  setActive('automate', document.querySelector('.node[data-node="automate"]'));

  /* ---- Onglets technique ---- */
  document.querySelectorAll('.tabs').forEach(function(group){
    var tabs = group.querySelectorAll('.tab');
    var panes = group.parentElement.querySelectorAll('.tabpane');
    tabs.forEach(function(tab){
      tab.addEventListener('click', function(){
        tabs.forEach(function(t){t.classList.remove('active')});
        panes.forEach(function(p){p.classList.remove('active')});
        tab.classList.add('active');
        var pane = group.parentElement.querySelector('#'+tab.dataset.tab);
        if(pane) pane.classList.add('active');
      });
    });
  });

  /* ---- année footer ---- */
  var y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();
});
