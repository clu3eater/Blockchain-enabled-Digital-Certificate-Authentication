function r(t){if(!t)return"—";const e=typeof t=="string"?new Date(t):t;return Number.isNaN(e.getTime())?"—":e.toLocaleDateString(void 0,{year:"numeric",month:"short",day:"numeric"})}export{r as f};
