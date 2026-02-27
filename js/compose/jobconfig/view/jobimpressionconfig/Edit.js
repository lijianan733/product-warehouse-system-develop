/**
 * Created by nan on 2020/7/10.
 * 大版的配置TemplateConfig
 * 排版配置impressionConfig
 */
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var jobConfigId = JSGetQueryString('jobConfigId');
    var tab = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.ImpressionConfigTabPanel', {
        jobConfigId: jobConfigId
    });
    page.add(tab);
})
