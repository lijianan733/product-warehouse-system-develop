/**
 * @Description:属性版本相关接口的rest,
 * 在新建和编辑，修改时候在url上加上对应的版本标记
 * @author nan
 * @date 2023/8/24
 */
Ext.define('Ext.ux.data.proxy.AttributeVersionRest', {
    extend: 'Ext.ux.data.proxy.Rest',
    alias: 'proxy.attribute_version_rest',
    attributeVersionId: null,
    /**
     *
     * 按道理只在修改，和新建时候需要添加该请求参数，现在不做该处理
     * @param request
     * @returns {*}
     */
    buildUrl: function (request) {
        var me = this,
            url = me.callParent(arguments);
        me.attributeVersionId = JSGetQueryString('attributeVersionId') || JSGetQueryString('versionedAttribute._id') || '';
        if (me.attributeVersionId) {
            console.log('attributeVersionId=' + me.attributeVersionId);
            url = Ext.urlAppend(url, Ext.String.format("{0}={1}", 'attributeVersionId', me.attributeVersionId));
        }
        //去上下文的接口特殊处理
        var productBomConfigId = JSGetQueryString('productBomConfigId') || '';//产品bom配置版本
        if (productBomConfigId) {
            if (/configurable\/\d+\/skuAttributes/.test(url) ||
                /configurable\/\d+\/attributes/.test(url) ||
                /api\/attributeProfile/.test(url)) {
                url = Ext.urlAppend(url, Ext.String.format("{0}={1}", 'bomId', productBomConfigId));
            }
        }
        return url;
    },
    doRequest: function (operation, callback, scope) {
        var me = this;
        var writer = this.getWriter(),
            filter = this.filter,
            attributeValues = this.attributeValues;
        var request = this.buildRequest(operation);
        if (operation.allowWrite()) {
            request = writer.write(request);
        }
        //合并接口里面所有返回数据
        me.mergeDate(request);
        //如果设置了filter控件，加入filter查询条件
        if (filter && Ext.isFunction(filter.getQuery) && operation.action === 'read') {
            var query = filter.getQuery();
            if (operation.sorters.length > 0)
                request.params.sort = this.encodeSorters(operation.sorters);
            if (Ext.isObject(query) || (Ext.isArray(query) && query.length > 0)) {
                request.params.filter = Ext.encode(query);
            }
        }
        if (attributeValues && Ext.isFunction(attributeValues.getQuery) && operation.action === 'read') {
            var attributeValuesQuery = attributeValues.getQuery();
            if (Ext.isObject(attributeValuesQuery) || (Ext.isArray(attributeValuesQuery) && attributeValuesQuery.length > 0)) {
                request.params.attributeValues = Ext.encode(attributeValuesQuery);
            }
        }
        Ext.apply(request, {
            binary: this.binary,
            headers: this.headers,
            timeout: this.timeout,
            scope: this,
            callback: this.createRequestCallback(request, operation, callback, scope),
            method: this.getMethod(request),
            disableCaching: false, // explicitly set it to false, ServerProxy handles caching
        });
        request.headers = request.headers || {};
        Ext.apply(request.headers, {
            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
        });
        JSCaptureBreadcrumb(
            '向' + request.proxy.url.split('?')[0] + '发送' + request.method + '请求',
            request.method,
            {
                action: request.action,
                binary: request.binary,
                callback: request.callback,
                url: request.url,
                disableCaching: request.disableCaching,
                failure: request.failure,
                method: request.method,
                params: request.params,
                records: request.records,
                timeout: request.timeout
            }
        );

        //处理属性版本的情况
        //get请求
        //添加对属性版本的处理
        var attributeVersionId = (JSGetQueryString('attributeVersionId') || '');
        if (attributeVersionId) {
            if (request.method.toUpperCase() == 'GET') {
                //需要加上filter参数的接口
                /*     var arr = [
                        api/pricingstrategies
                        api/attributeProfile
                        'api/mappingLink',
                        'api/oneWayProductAttributeMappings',
                        'api/twoWayProductAttributeMappings',
                        'api/multiDiscreteAttributeEnableOptionMappings',
                        'api/pricingconfigs',
                        'api/productcontingconfigs',
                        'api/productweightconfigs',
                        'api/productiondayconfigs',
                        'api/productAreaShippingConfigs',
                        'api/productDescriptions'
                        configurable/133829/skuAttributes
                        api/productAttributeMappings
                        api/pricingTableParts
                        api/partItemPricingTableSettings
                     ];*/
                //不需要加上filter的接口数据
                var notArr = [
                    /configurable\/\d+\/skuProduct/,//暂时说不需要
                    /configurable\/\d+\/skuProduct\/exclusive/,//暂时说不需要
                    /products\/configurable\/\d+\/skuAttributesV2/,
                    /api\/partnerproductpricingconfigs/,//暂时说不需要
                    /api\/partnercostingconfigs/,//暂时说不需要
                    /api\/partnerProductConfigs/,//暂时说不需要

                ];
                var isMatch = false;
                notArr.map(function (item) {
                    if (item.test(request.url) == true) {
                        isMatch = true;
                    }
                });
                if (isMatch == false) {//其他接口都加上filter
                    if (request.params.filter) {
                        var filter = Ext.decode(request.params.filter);
                        filter.push({
                            value: Number(attributeVersionId),
                            type: 'number',
                            name: 'versionedAttribute._id'
                        });
                        request.params.filter = Ext.encode(filter);
                    } else {
                        request.params.filter = Ext.encode([{
                            value: Number(attributeVersionId),
                            type: 'number',
                            name: 'versionedAttribute._id'
                        }]);
                    }
                }
            }
            //统一加上，就不专门区分了
            if (request.method.toUpperCase() == 'PUT' || request.method.toUpperCase() == 'POST') {
                //put POST请求
                if (request.jsonData) {
                    request.jsonData.versionedAttribute = {
                        _id: Number(attributeVersionId),
                        clazz: 'com.qpp.cgp.domain.product.attribute.VersionedProductAttribute'
                    }

                }
                if (request.records && request.records[0]) {
                    request.records[0].set('versionedAttribute', {
                        _id: Number(attributeVersionId),
                        clazz: 'com.qpp.cgp.domain.product.attribute.VersionedProductAttribute'
                    });
                }
            }
        }
        Ext.Ajax.request(request);
        return request;
    }
})
