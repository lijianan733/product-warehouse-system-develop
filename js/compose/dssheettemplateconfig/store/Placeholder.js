Ext.define("CGP.compose.dssheettemplateconfig.store.Placeholder", {
    extend: 'Ext.data.Store',
    requires: ["CGP.compose.dssheettemplateconfig.model.Placeholder"],

    model: 'CGP.compose.dssheettemplateconfig.model.Placeholder',
    autoSync: true,
    proxy: {
        type: 'memory'
    },
    autoLoad: true
});
